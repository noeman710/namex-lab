import * as THREE from "three";

function sculptureGeometry(slug: string) {
  if (slug === "strategy-design") {
    return new THREE.TorusKnotGeometry(1, 0.34, 360, 64, 2, 3);
  }

  if (slug === "immersive-experiences") {
    return new THREE.TorusGeometry(1, 0.27, 80, 240);
  }

  // Sample each closed silhouette in the viewing plane, weaving in depth
  // so the strands pass above and below one another at crossings.
  const points = Array.from({ length: 128 }, (_, i) => {
    const t = (i * Math.PI * 2) / 128;
    const x = Math.cos(t);
    const y = Math.sin(t);
    if (slug === "web-experiences") {
      // Two laps around the center, exchanging inner and outer strands in depth.
      const orbit = 1.35 + 0.48 * x;
      return new THREE.Vector3(
        orbit * Math.cos(2 * t),
        orbit * Math.sin(2 * t),
        0.48 * y,
      );
    }
    if (slug === "growth-marketing") {
      const r = 1 + 0.29 * Math.cos(5 * t);
      return new THREE.Vector3(r * x, r * y, 0.26 * Math.sin(5 * t));
    }
    return new THREE.Vector3(1.4 * x, 0.67 * Math.sin(2 * t), 0.47 * y);
  });

  const curve = new THREE.CatmullRomCurve3(points, true);
  const radius = slug === "growth-marketing" ? 0.21 : 0.36;
  return new THREE.TubeGeometry(curve, 384, radius, 64, true);
}

function chrome(tone: string) {
  return new THREE.ShaderMaterial({
    uniforms: { tint: { value: new THREE.Color(tone) } },
    vertexShader: `
      varying vec3 viewNormal;
      void main() {
        viewNormal = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      uniform vec3 tint;
      varying vec3 viewNormal;

      // Reflect a virtual studio with broad softboxes and narrow strip lights.
      float strip(float distanceToCenter, float width, float feather) {
        return 1. - smoothstep(width, width + feather, abs(distanceToCenter));
      }

      void main() {
        vec3 n = normalize(viewNormal);
        vec3 r = reflect(vec3(0., 0., -1.), n);
        float h = r.y + .24 * r.x - .17 * r.z;
        float side = r.x + .32 * r.z;
        vec3 silver = vec3(.85, .9, 1.);
        vec3 color = silver * (.012 + .34 * smoothstep(.02, .92, h));
        color += vec3(.78) * strip(h - .56, .13, .22);
        color += silver * .58 * strip(h + .45, .015, .24);
        color += vec3(.95) * strip(h + .27, .009, .028);
        color += mix(silver, tint, .55) * .58 * strip(side + .77, .045, .19);
        color += vec3(.93) * strip(side - .82, .018, .05);
        color += mix(silver, tint, .38) * pow(1. - max(n.z, 0.), 3.);
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
      }
    `,
  });
}

export function mountSculpture(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) {
    canvas.dataset.fallback = "";
    return;
  }

  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 4;
  const scene = new THREE.Scene();
  let slug = canvas.dataset.service!;
  let geometry = sculptureGeometry(slug);
  geometry.center();
  geometry.computeBoundingSphere();
  const material = chrome(
    getComputedStyle(canvas).getPropertyValue("--tone").trim(),
  );
  const mesh = new THREE.Mesh(geometry, material);
  mesh.scale.setScalar(0.93 / geometry.boundingSphere!.radius);
  scene.add(mesh);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let time = 0;
  let last = 0;
  let frame = 0;
  let changed = -Infinity;

  function draw(now: number) {
    if (last) time += Math.min(now - last, 60) / 1000;
    last = now;
    if (slug !== canvas.dataset.service) {
      slug = canvas.dataset.service!;
      geometry.dispose();
      geometry = sculptureGeometry(slug);
      geometry.center();
      geometry.computeBoundingSphere();
      mesh.geometry = geometry;
      material.uniforms.tint.value.set(canvas.dataset.tone!);
      changed = now;
    }
    const tilt = 1 - Number(canvas.dataset.align ?? 0);
    const reveal = reduced.matches ? 1 : Math.min(1, (now - changed) / 480);
    mesh.scale.setScalar(
      (0.93 - 0.13 * (1 - reveal) ** 3) / geometry.boundingSphere!.radius,
    );
    mesh.rotation.set(
      tilt * 0.24 * Math.sin(time * 0.5),
      tilt * 0.38 * Math.cos(time * 0.35),
      time * 0.16 - 0.32,
      "ZXY",
    );
    renderer.render(scene, camera);
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!visible || !canvas.clientWidth) return;
    const size = Math.min(
      1400,
      Math.round(canvas.clientWidth * devicePixelRatio),
    );
    if (canvas.width !== size || canvas.height !== size)
      renderer.setSize(size, size, false);
    draw(performance.now());
  }

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const resize = new ResizeObserver(sync);
  const changes = new MutationObserver(sync);
  changes.observe(canvas, {
    attributes: true,
    attributeFilter: ["data-service"],
  });
  visibility.observe(canvas.parentElement!);
  resize.observe(canvas);
  reduced.addEventListener("change", sync);

  return () => {
    cancelAnimationFrame(frame);
    changes.disconnect();
    visibility.disconnect();
    resize.disconnect();
    reduced.removeEventListener("change", sync);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
