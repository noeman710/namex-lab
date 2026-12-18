"use client";

import { observeScroll } from "@/lib/observe-scroll";
import { Fragment, useLayoutEffect, useRef, type CSSProperties } from "react";
import "./working-with-us.css";

const title = "Working with us".split(" ");
const copy =
  "We agree on the first release together. You can try each update on a staging site and give feedback before launch.".split(
    " ",
  );
// Overlap adjacent words so a wheel step still shows the intermediate colors.
const overlap = 5;
const steps = title.length + copy.length - 1 + overlap;

function words(text: string[], offset: number) {
  return text.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span style={{ "--word": offset + i } as CSSProperties}>{word}</span>
    </Fragment>
  ));
}

export function WorkingWithUs() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const track = ref.current!;
    const stage = track.firstElementChild as HTMLElement;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previous = -1;

    function draw() {
      frame = 0;
      const bounds = track.getBoundingClientRect();
      const distance = bounds.height - stage.offsetHeight;
      const progress =
        distance > 0 ? Math.min(1, Math.max(0, -bounds.top / distance)) : 1;
      if (progress === previous) return;
      previous = progress;
      track.style.setProperty("--step", String(progress * steps));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(schedule);
    let stopScroll: (() => void) | undefined;
    function sync() {
      resize.disconnect();
      stopScroll?.();
      if (!motion.matches) return;
      resize.observe(track);
      resize.observe(stage);
      stopScroll = observeScroll(track, schedule);
      draw();
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      resize.disconnect();
      cancelAnimationFrame(frame);
      stopScroll?.();
    };
  }, []);
  return (
    <section
      id="working"
      ref={ref}
      className="working-track"
      aria-labelledby="working-title"
      style={{ "--overlap": overlap } as CSSProperties}
    >
      <div className="working-stage">
        <h2 id="working-title" className="script-accent">
          {words(title, 0)}
        </h2>
        <p>{words(copy, title.length)}</p>
      </div>
    </section>
  );
}
