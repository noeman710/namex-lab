"use client";
import { useMessages } from "@/i18n/client";

import { play } from "../sound";
import { observeScroll } from "@/lib/observe-scroll";
import Image from "next/image";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, List } from "lucide-react";
import { Tabs } from "radix-ui";
import type { ServiceCard } from "@/data/contracts";
import { ColorLayers } from "../transitions/color-layers";
import { NavigationLink } from "../transitions/transition-link";
import { serviceColors } from "@/content/service-slots";
import { portfolioImage } from "@/lib/portfolio-image";
import "./solution-ring.css";

// Keep some velocity at each card center, even during slow trackpad input.
const easing = (index: number, last: number) =>
  `cubic-bezier(0.333333, ${index === 0 ? 0 : 0.12}, 0.666667, ${index === last - 1 ? 1 : 0.88})`;
const rotation = (step: number) =>
  `translateZ(calc(-1 * var(--depth))) rotateY(calc(${-step} * var(--pitch)))`;
const number = (index: number) => String(index + 1).padStart(2, "0");

export function SolutionRing({ services }: { services: ServiceCard[] }) {
  const t = useMessages().solutionRing;

  const last = services.length - 1;
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const navigation = useRef(0);
  const touch = useRef<[number, number] | null>(null);

  useLayoutEffect(() => {
    const element = stage.current!;
    const track = element.parentElement!;
    const wheel = element.querySelector<HTMLElement>(".ring-wheel")!;
    const shades = Array.from(
      element.querySelectorAll<HTMLElement>(".ring-shade"),
    );
    const animations: Animation[] = [];
    let frame = 0;
    let travel = 0;
    let selected = -1;
    let previous = -1;

    function draw() {
      frame = 0;
      if (!travel) return;
      const progress = -track.getBoundingClientRect().top / travel;
      const step = Math.max(0, Math.min(last, progress * last));
      if (previous === step) return;
      previous = step;
      if (!animations.length) {
        // Equivalent easing for browsers without native scroll timelines.
        const base = Math.floor(step);
        const t = step - base;
        const start = base === 0 ? 0 : 0.12;
        const end = base === last - 1 ? 1 : 0.88;
        const turn =
          base +
          3 * (1 - t) ** 2 * t * start +
          3 * (1 - t) * t ** 2 * end +
          t ** 3;
        wheel.style.transform = rotation(turn);
        shades.forEach((shade, i) => {
          shade.style.opacity = String(Math.min(1, Math.abs(turn - i)));
        });
      }
      const next = Math.round(step);
      if (selected !== next) {
        selected = next;
        setActive(next);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function measure() {
      const distance = Math.max(0, track.offsetHeight - element.offsetHeight);
      const native =
        distance > 0 &&
        Math.abs(element.offsetHeight - innerHeight) <= 1 &&
        typeof ViewTimeline !== "undefined" &&
        CSS.supports("animation-range: contain");
      if (native !== !!animations.length) {
        animations.splice(0).forEach((animation) => animation.cancel());
        if (native) {
          // Drive transforms and shading directly from the sticky interval.
          const timing: KeyframeAnimationOptions = {
            timeline: new ViewTimeline({ subject: track, inset: "0px" }),
            rangeStart: "contain 0%",
            rangeEnd: "contain 100%",
            fill: "both",
          };
          animations.push(
            wheel.animate(
              shades.map((_, i) => ({
                transform: rotation(i),
                easing: easing(i, last),
              })),
              timing,
            ),
          );
          shades.forEach((shade, i) => {
            animations.push(
              shade.animate(
                shades.map((_, j) => ({
                  opacity: i === j ? 0 : 1,
                  easing: easing(j, last),
                })),
                timing,
              ),
            );
          });
        }
      }
      travel = distance;
      previous = -1;
      if (!travel) {
        interrupt();
        selected = -1;
        wheel.style.removeProperty("transform");
        shades.forEach((shade) => shade.style.removeProperty("opacity"));
      }
      draw();
    }
    function interrupt() {
      cancelAnimationFrame(navigation.current);
    }
    const controls = new AbortController();
    for (const event of [
      "wheel",
      "touchstart",
      "pointerdown",
      "keydown",
      "resize",
    ]) {
      window.addEventListener(event, interrupt, {
        passive: true,
        signal: controls.signal,
      });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(element);
    const stopScroll = observeScroll(track, schedule);
    measure();
    return () => {
      interrupt();
      controls.abort();
      stopScroll();
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      cancelAnimationFrame(frame);
    };
  }, [last]);

  function go(index: number) {
    cancelAnimationFrame(navigation.current);
    if (index < 0 || index > last) return;
    const element = stage.current!;
    const bounds = element.parentElement!.getBoundingClientRect();
    const travel = bounds.height - element.offsetHeight;
    if (travel <= 0 || !last) {
      setActive(index);
      return;
    }
    // Keep button and swipe turns interruptible without leaving a native
    // smooth-scroll animation running after the user changes direction.
    const from = window.scrollY;
    const delta = bounds.top + (travel * index) / last;
    const duration = Math.min(650, 300 + 65 * Math.abs(index - active));
    let start: number | undefined;
    let expected = from;
    function advance(now: number) {
      if (Math.abs(window.scrollY - expected) > 1) return;
      start ??= now;
      const t = Math.min(1, (now - start) / duration);
      expected = from + delta * t * t * (3 - 2 * t);
      window.scrollTo({ top: expected, behavior: "instant" });
      if (t < 1) navigation.current = requestAnimationFrame(advance);
    }
    navigation.current = requestAnimationFrame(advance);
  }

  return (
    <div className="ring-track">
      <Tabs.Root
        ref={stage}
        className="solution-ring"
        value={String(active)}
        onValueChange={(value) => go(Number(value))}
        style={
          { "--rest": active, "--count": services.length } as CSSProperties
        }
      >
        <header className="ring-heading">
          <h2>
            {t.core} <span className="script-accent">{t.solutions}</span>
          </h2>
          <NavigationLink className="action" href="#services">
            {t.allSolutions} <List aria-hidden="true" />
          </NavigationLink>
        </header>
        <div
          className="ring-view"
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchStart={(event) => {
            const point = event.touches[0];
            touch.current = [point.clientX, point.clientY];
          }}
          onTouchEnd={(event) => {
            if (!touch.current) return;
            const [x, y] = touch.current;
            touch.current = null;
            const point = event.changedTouches[0];
            const dx = x - point.clientX;
            if (
              Math.abs(dx) > Math.max(42, Math.abs(point.clientY - y) * 1.5)
            ) {
              play("tap");
              go(active + Math.sign(dx));
            }
          }}
        >
          <div className="ring-wheel">
            {services.map(({ slug, name, summary }, i) => (
              <Tabs.Content
                key={slug}
                forceMount
                value={String(i)}
                className="ring-face"
                aria-hidden={i !== active}
                tabIndex={-1}
                style={
                  {
                    "--i": i,
                    "--accent": "var(--sweep-" + serviceColors.get(slug) + ")",
                  } as CSSProperties
                }
              >
                <Image
                  src={portfolioImage(slug)}
                  alt=""
                  fill
                  unoptimized
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : "auto"}
                  draggable={false}
                />
                <span className="ring-number" aria-hidden="true">
                  {number(i)}
                </span>
                <div className="ring-copy">
                  <strong>{name}</strong>
                  <p>{summary}</p>
                  <NavigationLink
                    href={"/solutions/" + slug}
                    className="action"
                    tabIndex={i === active ? 0 : -1}
                    aria-label={t.explore + " " + name}
                  >
                    {t.explore} <ArrowUpRight aria-hidden="true" />
                  </NavigationLink>
                </div>
                <span className="ring-shade" aria-hidden="true" />
                {i !== active && (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label={name}
                    className="ring-pick"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => go(i)}
                  />
                )}
              </Tabs.Content>
            ))}
          </div>
        </div>
        <div className="ring-controls">
          <button
            type="button"
            aria-label={t.previousSolution}
            disabled={!active}
            onClick={() => go(active - 1)}
          >
            <ColorLayers />
            <ArrowLeft size={19} />
          </button>
          <Tabs.List aria-label={t.chooseASolution}>
            {services.map((service, i) => (
              <Tabs.Trigger
                key={service.slug}
                value={String(i)}
                aria-label={service.name}
                style={
                  {
                    "--accent":
                      "var(--sweep-" + serviceColors.get(service.slug) + ")",
                  } as CSSProperties
                }
              />
            ))}
          </Tabs.List>
          <button
            type="button"
            aria-label={t.nextSolution}
            disabled={active === last}
            onClick={() => go(active + 1)}
          >
            <ColorLayers />
            <ArrowRight size={19} />
          </button>
        </div>
      </Tabs.Root>
    </div>
  );
}
