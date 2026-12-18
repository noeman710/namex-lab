import gsap from "gsap";
import { play } from "../sound";

export function layerSurface(root: HTMLElement) {
  const discs = Array.from(
    root.querySelectorAll<HTMLElement>(".color-layers > span"),
  );
  const title = root.querySelector<HTMLElement>(".route-title")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let animation: gsap.core.Animation | undefined;
  let sweeps: Animation[] = [];
  let pendingTitle: string | undefined;

  function resetTitle() {
    title.replaceChildren();
    title.style.removeProperty("opacity");
  }

  function idle() {
    root.dataset.phase = "idle";
    delete root.dataset.history;
    pendingTitle = undefined;
    resetTitle();
    sweeps.forEach((sweep) => sweep.cancel());
    sweeps = [];
  }

  // Native transform animations keep moving while React mounts the next page.
  function sweep(covering: boolean, done: () => void) {
    const previous = sweeps;
    const layers = covering ? discs : [...discs].reverse();
    const frames = covering
      ? ["translateY(100%)", "translateY(0%)"]
      : ["translateY(0%)", "translateY(-100%)"];
    const current = layers.map((layer, index) =>
      layer.animate(
        { transform: frames },
        {
          duration: covering ? 510 : 550,
          delay: index * 32,
          easing: "cubic-bezier(.55, 0, .25, 1)",
          fill: "both",
        },
      ),
    );
    sweeps = current;
    previous.forEach((sweep) => sweep.cancel());
    current[current.length - 1].onfinish = () => {
      if (sweeps === current) done();
    };
  }

  function reveal(name = "") {
    // A browser history change can load its destination during the first sweep.
    if (root.dataset.phase === "covering") {
      pendingTitle = name;
      return;
    }
    if (root.dataset.phase !== "covered") return;
    if (motion.matches) return idle();
    animation?.kill();
    const timeline = gsap.timeline();
    animation = timeline;
    if (name) {
      root.dataset.phase = "typing";
      // Keep the complete line layout stable throughout the reveal.
      const letters = Array.from(name, (letter) => {
        const span = document.createElement("span");
        span.textContent = letter;
        return span;
      });
      title.replaceChildren(...letters);
      let shown = 0;
      let lastStrike = -Infinity;
      const typing = { count: 0 };
      timeline
        .to(typing, {
          count: letters.length,
          duration: gsap.utils.clamp(0.32, 0.78, letters.length * 0.05),
          ease: "none",
          snap: { count: 1 },
          onUpdate() {
            // Coalesce letters revealed in the same frame, skipping spaces.
            let strike = -1;
            while (shown < typing.count) {
              if (letters[shown].textContent?.trim()) strike = shown;
              letters[shown++].setAttribute("data-typed", "");
            }
            const now = performance.now();
            if (strike >= 0 && now - lastStrike >= 35) {
              play("type", strike);
              lastStrike = now;
            }
          },
        })
        .to(title, { opacity: 0, duration: 0.14, delay: 0.16 });
    }
    timeline.call(() => {
      root.dataset.phase = "revealing";
      delete root.dataset.history;
      play("reveal");
      sweep(false, idle);
    });
  }

  function cover(complete: () => void) {
    animation?.kill();
    idle();
    if (motion.matches) {
      root.dataset.phase = "covered";
      complete();
      return;
    }
    root.dataset.phase = "covering";
    sweep(true, () => {
      root.dataset.phase = "covered";
      complete();
      if (pendingTitle !== undefined) reveal(pendingTitle);
    });
  }

  function finishOnReduce() {
    if (!motion.matches) return;
    if (root.dataset.phase === "covering") {
      sweeps.forEach((sweep) => sweep.finish());
    } else if (root.dataset.phase !== "covered") {
      animation?.kill();
      idle();
    }
  }
  motion.addEventListener("change", finishOnReduce);

  return {
    cover,
    hold() {
      // The in-page Back action has already covered the old route.
      if (root.dataset.phase === "covered") return;
      if (root.dataset.phase === "typing") {
        animation?.kill();
        resetTitle();
        root.dataset.phase = "covered";
        return;
      }
      cover(() => {});
      root.dataset.history = "";
    },
    reveal,
    dispose() {
      motion.removeEventListener("change", finishOnReduce);
      animation?.kill();
      idle();
    },
  };
}
