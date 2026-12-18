import gsap from "gsap";

const clamp = gsap.utils.clamp(0, 1);

export function createProjectLens(rows: HTMLElement[]) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const lenses = rows.map((row) => {
    const svg = row.querySelector<SVGSVGElement>(".lens-type")!;
    return {
      svg,
      path: svg.querySelector("path")!,
      projection: svg.querySelector("[data-lens-projection]")!,
      face: svg.querySelector<SVGUseElement>("[data-lens-face]")!,
      ghosts: [...svg.querySelectorAll<SVGUseElement>("[data-lens-ghost]")],
      width: 0,
      height: 0,
      em: 0,
      focus: { sharp: 0, dim: 0 },
    };
  });

  let focusTimeline: gsap.core.Timeline | undefined;

  return {
    measure() {
      lenses.forEach((lens) => {
        const width = lens.svg.clientWidth;
        const height = lens.svg.clientHeight;
        const em = parseFloat(getComputedStyle(lens.svg).fontSize);
        lens.width = width;
        lens.height = height;
        lens.em = em;
        lens.svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      });
    },
    project(index: number, position: number, speed: number) {
      const lens = lenses[index];
      const { width, height, em, focus, path, projection, face, ghosts } = lens;
      if (!width || !height) return;
      const distance = clamp((Math.abs(position) - 0.09) / 0.88);
      const edge = distance * distance * (3 - 2 * distance) * (1 - focus.sharp);
      const side = Math.sign(position);
      const baseline = height * 0.5 + em * 0.305 + side * edge * em * 0.07;
      const curve = side * edge * em * 0.32;
      // A quadratic baseline rotates the glyphs progressively toward the outer corners.
      path.setAttribute(
        "d",
        `M 0 ${baseline - curve} Q ${width / 2} ${baseline + curve} ${width} ${baseline - curve}`,
      );
      const cx = width / 2;
      const cy = height / 2;
      projection.setAttribute(
        "transform",
        `translate(${cx} ${cy}) scale(${1 - edge * 0.092} ${1 - edge * 0.25}) translate(${-cx} ${-cy})`,
      );
      face.style.opacity = String((1 - edge * 0.38) * (1 - focus.dim * 0.54));
      face.style.filter = `blur(${edge * 2.3 + focus.dim * 3.8}px)`;
      const trail = motion.matches ? 0 : speed * edge;
      ghosts.forEach((ghost, i) => {
        const depth = i === 0 ? 1 : 0.48;
        const y = (-side * edge * em * 0.22 - trail * em * 0.12) * depth;
        const x = (side * edge * em * 0.08 + trail * em * 0.038) * depth;
        ghost.style.transform = `translate(${x}px,${y}px)`;
        ghost.style.opacity = String(
          (edge * (i ? 0.19 : 0.105) + Math.abs(trail) * 0.065) *
            (1 - focus.dim * 0.76),
        );
        ghost.style.filter = `blur(${0.65 + edge * (i ? 1.1 : 1.9)}px)`;
      });
    },
    focus(index: number | null, count: number, draw: () => void) {
      focusTimeline?.kill();
      const immediate = motion.matches;
      focusTimeline = immediate ? undefined : gsap.timeline({ onUpdate: draw });
      lenses.forEach(({ focus }, i) => {
        const sharp = index === i % count ? 1 : 0;
        const dim = index !== null && !sharp ? 1 : 0;
        if (immediate) gsap.set(focus, { sharp, dim });
        else
          focusTimeline?.to(
            focus,
            { sharp, dim, duration: 0.23, ease: "power2.out" },
            0,
          );
      });
      if (immediate) draw();
    },
    dispose() {
      focusTimeline?.kill();
    },
  };
}
