"use client";
import { useMessages } from "@/i18n/client";

import { play } from "../sound";
import { primaryServiceCount } from "@/content/service-slots";
import { observeScroll } from "@/lib/observe-scroll";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowRight } from "lucide-react";
import { Tabs } from "radix-ui";
import type { ServiceCard } from "@/data/contracts";
import { Action } from "../ui";
import { ColorLayers } from "../transitions/color-layers";
import "./supporting-services.css";

const tones = ["#c3a2ff", "#85dbff", "#deff86", "#ffae88"];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
function ease(n: number) {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
}

export function SupportingServices({ services }: { services: ServiceCard[] }) {
  const t = useMessages().supportingServices;

  const choices = services.slice(primaryServiceCount);
  const [index, setIndex] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const count = choices.length;

  useEffect(() => {
    const element = canvas.current!;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void import("./chrome-sculpture")
          .then(({ mountSculpture }) => {
            if (!disposed) cleanup = mountSculpture(element);
          })
          .catch(() => {
            element.dataset.fallback = "";
          });
      },
      { rootMargin: "320px" },
    );
    observer.observe(element);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  useLayoutEffect(() => {
    const panel = stage.current!;
    const section = panel.parentElement!;
    const next = section.nextElementSibling as HTMLElement | null;
    const nativePin =
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("animation-range: entry 0% entry 100%");
    const art = canvas.current!;
    let frame = 0;
    let previous = -1;
    let current = -1;

    function draw() {
      frame = 0;
      const box = section.getBoundingClientRect();
      const height = panel.getBoundingClientRect().height;
      const travel = box.height - height;
      if (travel < 1) {
        panel.inert = false;
        panel.removeAttribute("data-finished");
        next?.style.removeProperty("--portal-shift");
        panel.style.removeProperty("--portal-radius");
        panel.style.removeProperty("--exit");
        panel.style.removeProperty("--zoom");
        panel.style.removeProperty("--fade");
        art.dataset.align = "0";
        previous = current = -1;
        return;
      }
      const progress = clamp(-box.top / travel);
      if (previous === progress) return;
      previous = progress;
      panel.inert = progress >= (count + 0.4) / (count + 2);
      // The first four beats show the services. The last two center and enter the ring.
      const position = progress * (count + 2);
      const active = Math.min(count - 1, Math.floor(position));
      // Ignore small trackpad reversals at the boundary between two services.
      const crossed = position < current - 0.04 || position >= current + 1.04;
      if (active !== current && (current < 0 || crossed)) {
        current = active;
        setIndex(active);
      }
      const exit = ease((position - count) / 0.65);
      const fade = ease((position - count) / 0.38);
      const enter = ease((position - count - 0.65) / 1.35);
      const size = art.clientWidth;
      const radius = Math.hypot(panel.clientWidth, height) / 2;
      const zoom = 1 + (enter * radius) / Math.max(1, size * 0.25);
      const cleared = enter > 0 && size * zoom * 0.25 >= radius;
      panel.toggleAttribute("data-finished", cleared || progress === 1);
      panel.style.setProperty("--exit", String(exit));
      panel.style.setProperty("--fade", String(fade));
      panel.style.setProperty("--zoom", String(zoom));
      art.dataset.align = String(exit);
      // Open the backdrop inside the chrome ring, keeping the incoming
      // heading covered even before the sculpture has reached the center.
      panel.style.setProperty(
        "--portal-radius",
        `${size * 0.34 * zoom * ease(enter * 12)}px`,
      );
      if (!nativePin && next?.id === "core") {
        const remaining = Math.max(0, Math.min(height, box.top + travel));
        next.style.setProperty("--portal-shift", `${-remaining}px`);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(() => {
      previous = -1;
      schedule();
    });
    resize.observe(panel);
    resize.observe(section);
    const stopScroll = observeScroll(section, schedule);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      stopScroll();
      next?.style.removeProperty("--portal-shift");
      panel.style.removeProperty("--portal-radius");
    };
  }, [count]);

  function select(i: number) {
    const panel = stage.current!;
    const box = panel.parentElement!.getBoundingClientRect();
    const travel = box.height - panel.getBoundingClientRect().height;
    if (travel < 1) return setIndex(i);
    window.scrollBy({
      top: box.top + (travel * (i + 0.45)) / (count + 2),
      behavior: "instant",
    });
  }

  return (
    <section
      id="services"
      className="supporting"
      aria-labelledby="supporting-title"
    >
      <Tabs.Root
        orientation="vertical"
        ref={stage}
        value={choices[index].slug}
        onValueChange={(slug) =>
          select(choices.findIndex((item) => item.slug === slug))
        }
        style={{ "--tone": tones[index] } as CSSProperties}
        className="service-exhibit"
      >
        <div className="exhibit-content shell">
          <h2 id="supporting-title">
            {t.supporting} <span className="script-accent">{t.services}</span>
          </h2>
          <Tabs.List
            aria-label={t.supportingServices}
            className="exhibit-choices"
          >
            {choices.map(({ slug, name }, i) => (
              <Tabs.Trigger key={slug} value={slug}>
                <ColorLayers />
                <small aria-hidden>0{i + 1}</small>
                <span>{name}</span>
                <ArrowRight aria-hidden />
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <div className="exhibit-text">
            {choices.map((service) => (
              <Tabs.Content
                key={service.slug}
                value={service.slug}
                className="exhibit-copy"
              >
                <p>{service.summary}</p>
                <Action href={`/solutions/${service.slug}`}>
                  {t.explore} {service.name}
                </Action>
              </Tabs.Content>
            ))}
          </div>
        </div>
        <div
          className="exhibit-art"
          aria-hidden="true"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            swipe.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerCancel={() => {
            swipe.current = null;
          }}
          onPointerUp={(event) => {
            if (!swipe.current || !event.isPrimary) return;
            const dx = event.clientX - swipe.current.x;
            const dy = event.clientY - swipe.current.y;
            swipe.current = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              play("tap");
              select((index + (dx < 0 ? 1 : -1) + count) % count);
            }
          }}
        >
          <canvas
            ref={canvas}
            data-service={choices[index].slug}
            data-tone={tones[index]}
            className="service-sculpture"
          />
        </div>
      </Tabs.Root>
    </section>
  );
}
