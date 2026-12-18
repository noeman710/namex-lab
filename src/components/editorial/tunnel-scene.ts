// Adapted from HeroTunnel (Framer Infinite_scroll, RFzWw3xnhlB4MeO81nW3).
import * as THREE from "three";

const depth = 6;
const count = 14;
const cell = 4;
const halfWidth = 12;
const halfHeight = 8;
const covers = [
  "scanvivo",
  "solutions",
  "collatera",
  "careers",
  "hotel-tarik",
  "journal",
  "lab",
];

function gridGeometry() {
  const lines: number[] = [];
  for (let x = -halfWidth; x <= halfWidth; x += cell) {
    for (const y of [-halfHeight, halfHeight])
      lines.push(x, y, 0, x, y, -depth);
  }
  for (let y = -halfHeight + cell; y < halfHeight; y += cell) {
    for (const x of [-halfWidth, halfWidth]) lines.push(x, y, 0, x, y, -depth);
  }
  for (const y of [-halfHeight, halfHeight])
    lines.push(-halfWidth, y, 0, halfWidth, y, 0);
  for (const x of [-halfWidth, halfWidth])
    lines.push(x, -halfHeight, 0, x, halfHeight, 0);
  return new THREE.BufferGeometry().setAttribute(
    "position",
    new THREE.Float32BufferAttribute(lines, 3),
  );
}

export function mountTunnel(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
  });
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050505);
  scene.fog = new THREE.FogExp2(0x050505, 0.035);
  const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 100);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let visible = false;
  let disposed = false;
  let target = 0;
  let previous = 0;
  const loader = new THREE.TextureLoader();
  // Upload one cover per frame instead of stalling the first visible frame.
  const pending: THREE.MeshBasicMaterial[] = [];
  let uploadFrame = 0;
  function upload() {
    uploadFrame = 0;
    const material = pending.shift();
    if (!material || disposed) return;
    renderer.initTexture(material.map!);
    material.visible = true;
    request();
    if (pending.length) uploadFrame = requestAnimationFrame(upload);
  }
  // All segments share the same textures, linework and two plane geometries.
  const materials = covers.map((name) => {
    const material = new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.87,
      visible: false,
    });
    const map = loader.load(`/images/portfolio/${name}.webp`, (texture) => {
      if (disposed) return;
      // Bake the editorial ink once per shared texture, never per frame.
      if (document.getElementById(`ink-${name}`)) {
        const image = texture.image as HTMLImageElement;
        const print = document.createElement("canvas");
        const context = print.getContext("2d");
        if (context && "filter" in context) {
          print.width = Math.min(image.naturalWidth, 768);
          print.height = Math.round(
            (print.width * image.naturalHeight) / image.naturalWidth,
          );
          context.filter = `url(#ink-${name})`;
          context.drawImage(image, 0, 0, print.width, print.height);
          material.map!.image = print;
        }
      }
      pending.push(material);
      if (!uploadFrame) uploadFrame = requestAnimationFrame(upload);
    });
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    material.map = map;
    return material;
  });
  const grid = gridGeometry();
  const ink = new THREE.LineBasicMaterial({
    color: 0x666666,
    transparent: true,
    opacity: 0.55,
  });
  const horizontal = new THREE.PlaneGeometry(cell - 0.4, depth - 0.4);
  const vertical = new THREE.PlaneGeometry(depth - 0.4, cell - 0.4);

  // Stagger the four faces, keeping a gap between adjacent pictures.
  const segments = Array.from({ length: count }, (_, i) => {
    const group = new THREE.Group();
    group.add(new THREE.LineSegments(grid, ink));
    const tile = (
      geometry: THREE.PlaneGeometry,
      index: number,
      x: number,
      y: number,
    ) => {
      const mesh = new THREE.Mesh(
        geometry,
        materials[(i * 3 + index) % materials.length],
      );
      mesh.position.set(x, y, -depth / 2);
      group.add(mesh);
      return mesh;
    };
    for (const side of [-1, 1]) {
      const column = (i * 5 + (side === 1 ? 3 : 0)) % 6;
      const row = (i * 3 + (side === 1 ? 2 : 0)) % 4;
      const plane = (col: number, index: number) => {
        tile(
          horizontal,
          index,
          (col - 2.5) * cell,
          side * halfHeight,
        ).rotation.x = (side * Math.PI) / 2;
      };
      plane(column, side === 1 ? 1 : 0);
      if ((i + side) % 3 === 0) plane((column + 3) % 6, side === 1 ? 5 : 4);
      tile(
        vertical,
        side === 1 ? 3 : 2,
        side * halfWidth,
        (row - 1.5) * cell,
      ).rotation.y = (-side * Math.PI) / 2;
    }
    scene.add(group);
    return group;
  });

  // Compile while approaching the section, before the first visible draw.
  void renderer.compileAsync(scene, camera).catch(() => {
    // Rendering can still compile on demand after a context restore.
  });

  function draw(now: number) {
    frame = 0;
    if (!visible || disposed || document.hidden) return;
    const dt = previous ? Math.min(64, now - previous) : 16;
    const delta = target - camera.position.z;
    camera.position.z +=
      Math.abs(delta) < 0.005 ? delta : delta * (1 - Math.exp(-dt / 150));
    // Wrap relative to the camera, even after large jumps or reverse scroll.
    segments.forEach((segment, i) => {
      segment.position.z =
        camera.position.z +
        depth -
        THREE.MathUtils.euclideanModulo(
          camera.position.z + depth + i * depth,
          depth * count,
        );
    });
    renderer.render(scene, camera);
    canvas.dataset.ready = "";
    if (Math.abs(delta) >= 0.005) {
      previous = now;
      request();
    } else previous = 0;
  }
  function request() {
    if (visible && !disposed && !frame && !document.hidden)
      frame = requestAnimationFrame(draw);
  }
  function scroll() {
    target = motion.matches ? 0 : canvas.getBoundingClientRect().top * 0.05;
    request();
  }
  function reset() {
    scroll();
    camera.position.z = target;
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Narrow the walls on phones so both side galleries remain in frame.
    scene.scale.x = Math.min(1, camera.aspect / 1.5);
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.6, 2048 / Math.max(w, h)),
    );
    renderer.setSize(w, h, false);
    reset();
  }
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) reset();
  });
  intersection.observe(canvas);
  const onScroll = () => {
    if (visible && !motion.matches) scroll();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  motion.addEventListener("change", reset);
  document.addEventListener("visibilitychange", reset);
  canvas.addEventListener("webglcontextrestored", reset);
  resize();
  return () => {
    disposed = true;
    cancelAnimationFrame(uploadFrame);
    cancelAnimationFrame(frame);
    size.disconnect();
    intersection.disconnect();
    window.removeEventListener("scroll", onScroll);
    motion.removeEventListener("change", reset);
    document.removeEventListener("visibilitychange", reset);
    canvas.removeEventListener("webglcontextrestored", reset);
    for (const material of materials) {
      material.map?.dispose();
      material.dispose();
    }
    grid.dispose();
    ink.dispose();
    horizontal.dispose();
    vertical.dispose();
    renderer.dispose();
  };
}
