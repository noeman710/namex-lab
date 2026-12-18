"use client";
import { useMessages } from "@/i18n/client";

import { useLayoutEffect, useRef } from "react";
import "./section-progress.css";

const palette = ["blue", "violet", "pink", "orange", "yellow", "lime", "white"];

function shuffledColors(previous: string) {
  const colors = [...palette];
  for (let i = colors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [colors[i], colors[j]] = [colors[j], colors[i]];
  }
  if (colors[0] === previous) [colors[0], colors[1]] = [colors[1], colors[0]];
  return colors;
}

export function SectionProgress({ loop = false }: { loop?: boolean }) {
  const t = useMessages().sectionProgress;

  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const labels: Record<string, string> = {
      intro: t.introduction,
      lab: t.theLab,
      objectives: t.objectives,
      working: t.workingWithUs,
      start: t.startAProject,
      footer: t.footer,
    };

    function sectionName(section: HTMLElement) {
      return (
        section.dataset.sectionName ??
        labels[section.id] ??
        section.querySelector("h1, h2")?.textContent?.trim() ??
        section.id.replaceAll("-", " ")
      );
    }

    const meter = ref.current!;
    const container = meter.parentElement!;
    const sections = Array.from(
      container.querySelectorAll<HTMLElement>(
        loop ? ".project-index-row" : ":scope > [id], :scope > .site-map",
      ),
    );
    const label = meter.querySelector("span")!;
    const ring = meter.querySelector<SVGCircleElement>(".section-fill")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let colors: string[] = [];
    let color = "";
    let starts: number[] = [];
    let active = -1;
    let lastPercent = -1;
    let frame = 0;
    let max = 0;

    function update() {
      frame = 0;
      if (max <= 0 || !sections.length) return;
      const y = Math.max(0, Math.min(max, window.scrollY));
      let index = 0;
      while (index + 1 < starts.length && y >= starts[index + 1]) index++;
      const distance = (starts[index + 1] ?? max) - starts[index];
      const progress = distance > 0 ? (y - starts[index]) / distance : 1;
      const changed = index !== active;
      if (changed) {
        meter.toggleAttribute("data-footer", sections[index].id === "footer");
        colors = shuffledColors(color);
        const title = sectionName(sections[index]);
        label.textContent = title;
        meter.setAttribute("aria-label", title);
        if (active >= 0 && !reduced.matches) {
          label.getAnimations().forEach((animation) => animation.cancel());
          label.animate(
            [
              {
                color: `var(--sweep-${colors[0]})`,
                opacity: 0.5,
                translate: index > active ? "0 6px" : "0 -6px",
              },
              { color: "var(--chalk)", opacity: 1, translate: "0 0" },
            ],
            { duration: 360, easing: "ease-out" },
          );
        }
        active = index;
      }
      // Keep each color tied to its scroll range so reversals retrace the fill.
      const next =
        colors[
          Math.min(colors.length - 1, Math.floor(progress * colors.length))
        ];
      if (next !== color) {
        color = next;
        ring.style.stroke = `var(--sweep-${color})`;
      }
      ring.style.strokeDashoffset = String(1 - progress);
      const percent = Math.round(progress * 100);
      if (percent !== lastPercent) {
        lastPercent = percent;
        meter.setAttribute("aria-valuenow", String(percent));
      }
    }

    function measure() {
      const height = document.documentElement.scrollHeight;
      max = height - window.innerHeight;
      meter.hidden = max <= 0 || sections.length === 0;
      if (meter.hidden) return;
      // Switch as the next section reaches the viewport center. Reserve
      // scroll space for short sections near the beginning and end too.
      const reserve = max / height / 2;
      const origin = loop
        ? sections[0].getBoundingClientRect().top + window.scrollY
        : 0;
      starts = sections.map((section, i) => {
        if (!i) return 0;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (loop) return Math.round(top - origin);
        return Math.max(
          top * reserve,
          Math.min(
            top - window.innerHeight / 2,
            max - (height - top) * reserve,
          ),
        );
      });
      schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(measure);
    sections.forEach((section) => observer.observe(section));
    observer.observe(container);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
    };
  }, [loop, t]);

  return (
    <div
      ref={ref}
      className="section-progress"
      role="progressbar"
      aria-label={t.sectionProgress}
      aria-valuenow={0}
      hidden
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" />
        <circle
          className="section-fill"
          cx="10"
          cy="10"
          r="8"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      </svg>
      <span />
    </div>
  );
}
