import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { brandSymbol } from "@/lib/brand-assets";

function extrude(shapes: THREE.Shape[], height: number) {
  const scale = height / brandSymbol.height;
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: 36 * scale,
    bevelThickness: 4 * scale,
    bevelSize: 3 * scale,
    bevelSegments: 6,
    curveSegments: 24,
  });
  geometry.center();
  geometry.rotateX(Math.PI);
  const positions = geometry.getAttribute("position");
  const bottom = new THREE.Color(0.52, 0.52, 0.52);
  const top = new THREE.Color(1, 1, 1);
  const color = new THREE.Color();
  const colors = new Float32Array(positions.count * 3);
  for (let i = 0; i < positions.count; i++) {
    color.lerpColors(
      bottom,
      top,
      THREE.MathUtils.clamp(positions.getY(i) / height + 0.5, 0, 1),
    );
    color.toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

export function mountSymbol(
  canvas: HTMLCanvasElement,
  svg: string,
  initialColor: string,
  wordmark = false,
) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  // Each letter is one SVG path, including its counters. The six paths
  // inside the symbol viewBox rotate together around a single pivot.
  const symbol: THREE.Shape[] = [];
  const letters: THREE.Shape[][] = [];
  for (const path of new SVGLoader().parse(svg).paths) {
    const shapes = path.toShapes();
    if (!shapes.length) continue;
    if (shapes[0].getPoint(0).x <= brandSymbol.width) symbol.push(...shapes);
    else if (wordmark) letters.push(shapes);
  }
  const geometry = extrude(symbol, brandSymbol.height);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const resize = new ResizeObserver(() => {
    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    const width = Math.round(canvas.clientWidth * pixelRatio);
    const height = Math.round(canvas.clientHeight * pixelRatio);
    if (width && height) renderer.setSize(width, height, false);
  });
  resize.observe(canvas);
  const scene = new THREE.Scene();
  // Keep 17 units of clearance around the artwork for the bevel and tilt.
  const right = wordmark ? 1175 - brandSymbol.width / 2 + 17 : 137;
  const camera = new THREE.OrthographicCamera(-137, right, 137, -137, 1, 1000);
  camera.position.z = 500;
  const target = new THREE.Color(initialColor);
  const blend = target.clone();
  const material = new THREE.MeshPhysicalMaterial({
    color: target,
    vertexColors: true,
    metalness: 0.48,
    roughness: 0.42,
    clearcoat: 0.55,
  });
  const mark = new THREE.Mesh(geometry, material);
  mark.rotation.set(-0.175, 0.436, -0.14, "ZXY");
  const glyphs = letters.map((shapes) => {
    const bounds = new THREE.Box2().setFromPoints(
      shapes.flatMap((shape) => shape.getPoints(24)),
    );
    const center = bounds.getCenter(new THREE.Vector2());
    const glyph = new THREE.Mesh(
      extrude(shapes, bounds.max.y - bounds.min.y),
      material,
    );
    glyph.position.set(
      center.x - brandSymbol.width / 2,
      brandSymbol.height / 2 - center.y,
      0,
    );
    scene.add(glyph);
    return glyph;
  });
  const key = new THREE.DirectionalLight(0xffffff, 3.6);
  key.position.set(-3, 4, 5);
  const rim = new THREE.DirectionalLight(0xffffff, 4);
  rim.position.set(4, 1, -2);
  scene.add(mark, key, rim, new THREE.HemisphereLight(0xffffff, 0xeeeeee, 1.6));

  const events = new AbortController();
  const options = { signal: events.signal };
  let drag: { id: number; x: number; time: number } | undefined;
  let speed = 0.8;
  let startX = 0;
  let turned = false;
  if (wordmark) {
    canvas.addEventListener(
      "click",
      (event) => {
        if (turned && event.detail) event.preventDefault();
      },
      options,
    );
  }
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      startX = event.clientX;
      turned = false;
      canvas.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, time: event.timeStamp };
      speed = 0;
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      if (Math.abs(event.clientX - startX) > 5) turned = true;
      const angle = ((event.clientX - drag.x) * Math.PI) / canvas.clientHeight;
      mark.rotation.y += angle;
      speed = THREE.MathUtils.clamp(
        (angle * 1000) / Math.max(8, event.timeStamp - drag.time),
        -10,
        10,
      );
      drag.x = event.clientX;
      drag.time = event.timeStamp;
    },
    options,
  );
  canvas.addEventListener(
    "lostpointercapture",
    (event) => {
      if (drag?.id !== event.pointerId) return;
      if (event.timeStamp - drag.time > 100) speed = 0;
      drag = undefined;
    },
    options,
  );

  let last = 0;
  function draw(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!drag) {
      speed = THREE.MathUtils.damp(speed, 0.8, 3, dt);
      mark.rotation.y += speed * dt;
    }
    // Ease the destination too, so changing hues preserves the ongoing motion.
    const easing = 1 - Math.exp(-1.65 * dt);
    blend.lerp(target, easing);
    material.color.lerp(blend, easing);
    for (const glyph of glyphs) glyph.quaternion.copy(mark.quaternion);
    renderer.render(scene, camera);
  }
  const observer = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? draw : null);
  });
  observer.observe(canvas);
  canvas.dataset.ready = "";
  return {
    setColor(value: string) {
      target.set(value);
    },
    dispose() {
      observer.disconnect();
      resize.disconnect();
      events.abort();
      renderer.setAnimationLoop(null);
      geometry.dispose();
      for (const glyph of glyphs) glyph.geometry.dispose();
      material.dispose();
      renderer.dispose();
      delete canvas.dataset.ready;
    },
  };
}
