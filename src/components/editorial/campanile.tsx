"use client";
import { useMessages } from "@/i18n/client";

import { observeScroll } from "@/lib/observe-scroll";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolioImage } from "@/lib/portfolio-image";
import Link, { NavigationLink } from "../transitions/transition-link";
import { useArrowCursor } from "./arrow-cursor";
import "./campanile.css";

type Story = {
  title: string;
  summary: string;
  href: string;
  image: string;
  time: string;
};

const number = (n: number) => String(n).padStart(2, "0");
const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value));

// Campanile's first neighbour is 30% of the focal card. Beyond it the
// spacing follows the integral of the scale curve, keeping gaps consistent.
function layout(offset: number, height: number) {
  const d = Math.abs(offset);
  const falloff = 0.78;
  const decay = falloff ** (d - 1);
  const gap = height * 0.065;
  const first = height * 0.65 + gap;
  const blend = d < 1 ? d * d * (3 - 2 * d) : 1;
  // Match the speed of the smaller previews at the first neighbour.
  const y =
    d <= 1
      ? d * first + height * 0.35 * d * d * (1 - d)
      : first +
        gap * (d - 1) +
        (height * 0.3 * (decay - 1)) / Math.log(falloff);
  return {
    y: Math.sign(offset) * y,
    scale: d <= 1 ? 1 - blend * 0.7 : 0.3 * decay,
    opacity: d <= 1 ? 1 - blend * 0.3 : 0.7 ** d,
    blur: Math.min(6, (d <= 1 ? blend : d) * 1.2),
  };
}

export function Campanile({ stories }: { stories: Story[] }) {
  const t = useMessages().campanile;

  const { handlers, cursor } = useArrowCursor(t.read);
  const viewport = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = stories.length;
  const current = stories[index] ?? stories[0];

  useEffect(() => {
    const root = viewport.current!;
    const stage = root.parentElement!;
    const track = stage.parentElement!;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-slot]"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const { signal } = events;
    let travel = 0;
    let height = 1;
    let active = 0;
    let lastPosition = -1;
    let position = 0;
    let velocity = 0;
    let lastTime = 0;
    let frame = 0;
    let dragged = false;
    let drag: { id: number; y: number; top: number } | null = null;

    function scrollPosition() {
      if (!travel) return 0;
      return (
        clamp(-track.getBoundingClientRect().top / travel, 1) * (count - 1)
      );
    }

    function paint(now: number) {
      frame = 0;
      const progress = scrollPosition();
      // Slow down near each article without stopping between scroll events.
      const turn = 2 * Math.PI;
      const target = progress - (0.52 * Math.sin(turn * progress)) / turn;
      if (reduced.matches || lastPosition < 0) {
        position = reduced.matches ? Math.round(progress) : target;
        velocity = 0;
        lastTime = 0;
      } else {
        // Critically damped motion keeps momentum across uneven wheel events.
        const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.064) : 1 / 60;
        const error = position - target;
        const rate = drag && dragged ? 36 : 28 + 8 * Math.abs(error);
        const impulse = velocity + rate * error;
        const decay = Math.exp(-rate * dt);
        position = target + (error + impulse * dt) * decay;
        velocity = (velocity - rate * impulse * dt) * decay;
        if (
          Math.abs(position - target) > 0.0001 ||
          Math.abs(velocity) > 0.002
        ) {
          lastTime = now;
          schedule();
        } else {
          position = target;
          velocity = lastTime = 0;
        }
      }
      if (Math.abs(position - active) > 0.53) {
        active = Math.round(position);
        setIndex(active);
      }
      if (position === lastPosition) return;
      lastPosition = position;
      cards.forEach((card, i) => {
        const offset = i - position;
        const distance = Math.abs(offset);
        card.hidden = distance > 3.5;
        if (card.hidden) return;
        const box = layout(offset, height);
        card.style.transform = `translate3d(-50%, calc(-50% + ${box.y}px), 0) scale(${box.scale})`;
        card.style.opacity = String(box.opacity);
        card.style.filter =
          box.blur < 0.05 ? "none" : `blur(${box.blur / box.scale}px)`;
        card.style.zIndex = String(100 - Math.round(distance * 10));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function resize() {
      travel = Math.max(0, track.offsetHeight - stage.offsetHeight);
      const nextHeight = root.querySelector("canvas")!.offsetHeight || 1;
      if (nextHeight !== height) lastPosition = -1;
      height = nextHeight;
      schedule();
    }
    function focusCard(i: number, smooth = true) {
      if (!travel || count < 2) return;
      const origin = window.scrollY + track.getBoundingClientRect().top;
      window.scrollTo({
        top: origin + (travel * clamp(i, count - 1)) / (count - 1),
        behavior: smooth && !reduced.matches ? "smooth" : "instant",
      });
    }
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    observer.observe(stage);
    observer.observe(track);
    resize();
    const stopScroll = observeScroll(track, schedule);
    reduced.addEventListener("change", schedule, { signal });
    root.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          const next = active + (e.key === "ArrowDown" ? 1 : -1);
          if (next < 0 || next >= count) return;
          e.preventDefault();
          focusCard(next);
        }
        if (e.key === "Enter" && e.target === root) cards[active].click();
      },
      { signal },
    );

    // Touch and wheel use native scrolling. Mouse drag moves the same scroll area.
    root.addEventListener(
      "pointerdown",
      (e) => {
        dragged = false;
        if (e.pointerType === "mouse" && e.button === 0 && count > 1)
          drag = { id: e.pointerId, y: e.clientY, top: scrollPosition() };
      },
      { signal },
    );
    root.addEventListener(
      "pointermove",
      (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        const dy = drag.y - e.clientY;
        if (!dragged) {
          if (Math.abs(dy) < 5) return;
          root.setPointerCapture(e.pointerId);
          root.dataset.dragging = "";
          dragged = true;
        }
        focusCard(drag.top + dy / (height * 0.8), false);
      },
      { signal },
    );
    function release(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const delta = scrollPosition() - drag.top;
      const start = Math.round(drag.top);
      drag = null;
      if (!dragged) return;
      const nearest = Math.round(scrollPosition());
      delete root.dataset.dragging;
      focusCard(
        nearest === start && Math.abs(delta) > 0.14
          ? start + Math.sign(delta)
          : nearest,
      );
    }
    window.addEventListener("pointerup", release, { signal });
    window.addEventListener("pointercancel", release, { signal });
    root.addEventListener("lostpointercapture", release, { signal });
    root.addEventListener(
      "click",
      (e) => {
        const card = (e.target as Element).closest<HTMLElement>("[data-slot]");
        if (!card) return;
        const slot = Number(card.dataset.slot);
        if (e.detail && dragged) {
          e.preventDefault();
          e.stopPropagation();
        } else if (slot !== active) {
          e.preventDefault();
          e.stopPropagation();
          focusCard(slot);
        }
      },
      { capture: true, signal },
    );

    let disposeRipple: (() => void) | undefined;
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      import("./campanile-ripple")
        .then(({ attachRipple }) => {
          if (!signal.aborted) disposeRipple = attachRipple(root, reduced);
        })
        .catch(() => {
          /* The image links work without WebGL. */
        });
    }
    return () => {
      stopScroll();
      events.abort();
      disposeRipple?.();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count]);

  return (
    <div
      className="campanile shell"
      data-single={count === 1}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.insights}
    >
      <div className="campanile-title" aria-live="polite" aria-atomic="true">
        <span>
          {number(index + 1)} / {number(count)}
        </span>
        <h2 key={current.href}>
          <NavigationLink className="sweep-title" href={current.href}>
            <span>{current.title}</span>
          </NavigationLink>
        </h2>
      </div>
      <div
        ref={viewport}
        {...handlers}
        className="campanile-window"
        tabIndex={0}
        role="group"
        aria-label={t.scrollOrDragVerticallyOrUse}
      >
        <div className="campanile-deck">
          {stories.map((story, slot) => {
            return (
              <Link
                key={story.href}
                href={story.href}
                data-slot={slot}
                data-focused={slot === index}
                aria-label={story.title}
                aria-hidden={slot !== index}
                tabIndex={-1}
                draggable={false}
              >
                <Image
                  src={portfolioImage(story.image)}
                  alt=""
                  unoptimized
                  draggable={false}
                  fill
                />
              </Link>
            );
          })}
          <canvas aria-hidden="true" />
        </div>
      </div>
      {cursor}
      <div className="campanile-caption" key={current.href}>
        <p>{current.summary}</p>
        <span>{current.time}</span>
      </div>
    </div>
  );
}
