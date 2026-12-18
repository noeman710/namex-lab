import * as THREE from "three";

// Campanile's ripple mode, with the original wave frequency and RGB split.
const fragmentShader = `
  varying vec2 coords;
  uniform sampler2D photo;
  uniform vec2 pointer, crop;
  uniform float aspect, time, power, waveScale;

  vec2 cover(vec2 p) {
    return clamp((p - 0.5) * crop + 0.5, 0., 1.);
  }
  void main() {
    vec2 units = vec2(aspect, 1.) * waveScale;
    vec2 delta = (coords - pointer) * units;
    float d = length(delta);
    float falloff = (1. - smoothstep(0., .38, d)) * power;
    vec2 dir = delta / max(d, .0001) / units;
    vec2 uv0 = coords + dir * sin(d * 46. - time * 5.5) * .02 * falloff;
    vec2 split = dir * .014 * falloff;
    vec3 rgb = vec3(texture2D(photo, cover(uv0 + split)).r,
                    texture2D(photo, cover(uv0)).g,
                    texture2D(photo, cover(uv0 - split)).b);
    gl_FragColor = vec4(rgb + .05 * falloff, 1.);
  }
`;

type Surface = {
  card: HTMLElement;
  image: HTMLImageElement | HTMLCanvasElement;
  waveHeight?: number;
};

function focusedStory(target: Element) {
  const card = target.closest<HTMLElement>('[data-focused="true"]');
  const image = card?.querySelector("img");
  if (
    !card ||
    !image?.naturalWidth ||
    card.offsetWidth - card.getBoundingClientRect().width > 1
  )
    return;
  return { card, image };
}

export function attachRipple(
  root: HTMLElement,
  reduced: MediaQueryList,
  surface: (target: Element) => Surface | undefined = focusedStory,
  canvas = root.querySelector("canvas")!,
) {
  const events = new AbortController();
  const { signal } = events;
  const pointer = new THREE.Vector2();
  const texture = new THREE.Texture();
  const uniforms = {
    photo: { value: texture },
    pointer: { value: new THREE.Vector2() },
    crop: { value: new THREE.Vector2() },
    aspect: { value: 1 },
    waveScale: { value: 1 },
    power: { value: 0 },
    time: { value: 0 },
  };
  const camera = new THREE.Camera();
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      fragmentShader,
      vertexShader: `
      varying vec2 coords;
      void main() {
        coords = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,
    }),
  );
  let renderer: THREE.WebGLRenderer | undefined;
  let frame = 0;
  let inside = false;
  let last = 0;
  function hide() {
    if (!frame && !inside) return;
    inside = false;
    cancelAnimationFrame(frame);
    frame = 0;
    uniforms.power.value = 0;
    canvas.style.visibility = "hidden";
  }
  function draw(now: number) {
    if (
      !renderer ||
      reduced.matches ||
      (!inside && uniforms.power.value < 0.005)
    ) {
      hide();
      return;
    }
    const dt = Math.min(0.04, (now - last) / 1000);
    last = now;
    uniforms.time.value = now / 1000;
    uniforms.power.value = THREE.MathUtils.damp(
      uniforms.power.value,
      inside ? 1 : 0,
      10,
      dt,
    );
    uniforms.pointer.value.lerp(pointer, 1 - Math.exp(-14 * dt));
    renderer.render(quad, camera);
    canvas.style.visibility = "visible";
    frame = requestAnimationFrame(draw);
  }

  root.addEventListener(
    "pointermove",
    (event) => {
      if (event.buttons || event.pointerType !== "mouse" || reduced.matches)
        return;
      const current = surface(event.target as Element);
      if (!current) {
        inside = false;
        return;
      }
      const { card, image } = current;
      const box = card.getBoundingClientRect();
      pointer.set(
        (event.clientX - box.left) / box.width,
        1 - (event.clientY - box.top) / box.height,
      );
      if (!renderer) {
        const context = canvas.getContext("webgl2");
        if (!context) return;
        renderer = new THREE.WebGLRenderer({ canvas, context });
        renderer.setPixelRatio(Math.min(2, devicePixelRatio));
      }
      if (texture.image !== image) {
        hide();
        texture.dispose();
        // WebGL samples the source pixels before CSS filters are applied.
        const filter = getComputedStyle(image).filter;
        canvas.style.filter = filter.includes("#ink-") ? filter : "";
        texture.image = image;
        texture.needsUpdate = true;
      }
      inside = true;
      if (frame) return;
      const ratio =
        image instanceof HTMLCanvasElement
          ? box.width / box.height
          : image.naturalWidth / image.naturalHeight;
      const aspect = box.width / box.height;
      uniforms.aspect.value = aspect;
      // Keep the ripple sized to the lettering even on tall hero canvases.
      uniforms.waveScale.value =
        box.height / (current.waveHeight || box.height);
      uniforms.crop.value.set(
        Math.min(1, aspect / ratio),
        Math.min(1, ratio / aspect),
      );
      uniforms.pointer.value.copy(pointer);
      renderer.setSize(box.width, box.height, false);
      frame = requestAnimationFrame(draw);
    },
    { signal },
  );
  root.addEventListener(
    "pointerleave",
    () => {
      inside = false;
    },
    { signal },
  );
  root.addEventListener("pointerdown", hide, { signal });
  root.addEventListener("scroll", hide, { signal, passive: true });
  window.addEventListener("scroll", hide, { signal, passive: true });
  window.addEventListener("resize", hide, { signal });
  canvas.addEventListener("webglcontextlost", hide, { signal });
  return () => {
    events.abort();
    hide();
    texture.dispose();
    quad.geometry.dispose();
    quad.material.dispose();
    renderer?.dispose();
  };
}
