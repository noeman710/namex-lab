"use client";
import { useMessages } from "@/i18n/client";

import { observeScroll } from "@/lib/observe-scroll";
import { Tabs } from "radix-ui";
import { ColorLayers } from "../transitions/color-layers";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { MethodSticker } from "./method-stickers";
import "./method-panels.css";

const accents = [
  "#bda5ff",
  "#88d9ff",
  "#ff96ca",
  "#ff9b78",
  "#ffda73",
  "#cafa79",
];

export function MethodPanels({
  items,
}: {
  items: readonly (readonly [string, string])[];
}) {
  const t = useMessages().methodPanels;

  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const end = items.length - 1;
  const last = active === end;

  useLayoutEffect(() => {
    const panel = stage.current!;
    const section = panel.parentElement!;
    let frame = 0;
    let previous = -1;
    function update() {
      frame = 0;
      const distance = section.offsetHeight - panel.offsetHeight;
      if (distance <= 0) {
        previous = -1;
        panel.style.removeProperty("--position");
        return;
      }
      const top = section.getBoundingClientRect().top;
      panel.toggleAttribute(
        "data-reached",
        top <= panel.offsetHeight * 0.18 &&
          top >= -distance - panel.offsetHeight,
      );
      // Leave half a step to read the last panel before releasing the page.
      const position = Math.max(
        0,
        Math.min(end, (-top / distance) * (end + 0.5)),
      );
      if (position === previous) return;
      panel.style.setProperty("--position", String(position));
      if (Math.floor(position) !== Math.floor(previous))
        setActive(Math.floor(position));
      previous = position;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(panel);
    resize.observe(section);
    const stopScroll = observeScroll(section, schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      stopScroll();
    };
  }, [end]);

  function select(index: number) {
    const panel = stage.current!;
    const section = panel.parentElement!;
    const distance = section.offsetHeight - panel.offsetHeight;
    if (distance <= 0) {
      setActive(index);
      return;
    }
    const top = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo({
      top: Math.ceil(top + (distance * index) / (end + 0.5)),
      behavior: "instant",
    });
  }
  return (
    <Tabs.Root
      ref={stage}
      className="method-panels shell"
      value={String(active)}
      onValueChange={(value) => select(Number(value))}
      style={
        {
          "--accent": accents[active % accents.length],
          "--steps": items.length,
          "--selected": active,
        } as CSSProperties
      }
    >
      <h2 className="section-title">
        {t.howWe} <span className="script-accent">{t.build}</span>
      </h2>
      <Tabs.List ref={track} aria-label={t.howWeBuild} className="method-track">
        {items.map(([title], index) => (
          <Tabs.Trigger
            key={title}
            value={String(index)}
            data-past={index < active}
            style={{ "--index": index } as CSSProperties}
          >
            <span className="method-node">
              <ColorLayers />
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="method-label">{title}</span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {items.map(([title, description], index) => (
        <Tabs.Content
          className="method-stage"
          key={title}
          value={String(index)}
        >
          <div className="method-copy">
            <h3>{title}</h3>
            <p>{description}</p>
            <button
              type="button"
              onClick={() => {
                const next = last ? 0 : index + 1;
                select(next);
                track.current
                  ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                  [next]?.focus({ preventScroll: true });
              }}
            >
              {last ? (
                <>
                  {t.backToStart} <RotateCcw size={18} />
                </>
              ) : (
                <>
                  {t.nextStep} <ArrowRight size={18} aria-hidden />
                </>
              )}
            </button>
          </div>
          <MethodSticker step={index} />
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
