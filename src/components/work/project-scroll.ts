import { createProjectLens } from "./project-lens";

export function bindProjectScroll(root: HTMLElement) {
  const rows = [...root.querySelectorAll<HTMLElement>(".project-index-row")];
  const lens = createProjectLens(rows);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  const count = root.querySelectorAll("[data-original]").length;
  let cycle = 0;

  // Keep native scrolling in the middle copy, preserving the partial row.
  function scroll() {
    const y = window.scrollY;
    if (cycle && Math.abs(y - cycle) > cycle * 0.65) {
      window.scrollTo({
        top: y + Math.round((cycle - y) / cycle) * cycle,
        behavior: "instant",
      });
    }
    draw();
  }

  function draw() {
    const center = innerHeight / 2;
    const positions = rows.map((row) => {
      const box = row.getBoundingClientRect();
      return (box.top + box.height / 2 - center) / center;
    });
    positions.forEach(
      (position, i) =>
        Math.abs(position) < 1.7 &&
        lens.project(i, motion.matches ? 0 : position, 0),
    );
  }
  function measure() {
    const next = root.getBoundingClientRect().height / 3;
    if (cycle && cycle !== next) {
      window.scrollTo({
        top: (window.scrollY * next) / cycle,
        behavior: "instant",
      });
    }
    cycle = next;
    lens.measure();
    scroll();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(root);
  root.dataset.opticsReady = "";
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", measure);
  motion.addEventListener("change", draw);
  measure();
  return {
    setFocus(index: number | null) {
      lens.focus(index, count, draw);
    },
    destroy() {
      lens.dispose();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", draw);
      delete root.dataset.opticsReady;
      resize.disconnect();
    },
  };
}
