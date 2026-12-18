"use client";

import { ArrowDown, RotateCcw, Volume2, VolumeX } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { ColorLayers } from "@/components/transitions/color-layers";
import { beginPeel, prepareSticker } from "./sticker-peel";
import { play, toggleSound, useSound } from "@/components/sound";
import { stickers } from "@/components/stickers";
import "./culture-board.css";

function position(el: HTMLButtonElement, x: number, y: number) {
  const width = el.offsetParent!.clientWidth;
  const height = el.offsetParent!.clientHeight;
  el.style.left =
    (Math.max(0, Math.min(width - el.offsetWidth, x)) / width) * 100 + "%";
  el.style.top =
    (Math.max(0, Math.min(height - el.offsetHeight, y)) / height) * 100 + "%";
}

export function CultureBoard() {
  const board = useRef<HTMLElement>(null);
  const [moved, setMoved] = useState(false);
  const muted = !useSound();
  const pictures = useRef(new Map<HTMLButtonElement, HTMLImageElement>());
  const rewinds = useRef(new Map<HTMLButtonElement, () => void>());
  const drag = useRef<{
    el: HTMLButtonElement;
    id: number;
    x: number;
    y: number;
    left: number;
    top: number;
    peel: ReturnType<typeof beginPeel>;
    lastSound: number;
    detached: boolean;
  } | null>(null);
  const skipClick = useRef(false);

  function sound(drop = false) {
    play(drop ? "drop" : "peel");
  }
  const cancel = useCallback(() => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    rewinds.current.get(d.el)?.();
    delete d.el.dataset.lifted;
    delete d.el.dataset.peeling;
    if (d.detached) position(d.el, d.left, d.top);
    if (d.el.hasPointerCapture(d.id)) d.el.releasePointerCapture(d.id);
  }, []);

  useEffect(() => {
    const images = pictures.current;
    const returns = rewinds.current;
    board
      .current!.querySelectorAll<HTMLButtonElement>(".culture-sticker")
      .forEach((el) => {
        images.set(el, prepareSticker(el.querySelector("svg")!));
      });
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") cancel();
    }
    window.addEventListener("keydown", escape);
    window.addEventListener("blur", cancel);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("blur", cancel);
      returns.forEach((stop) => stop());
      returns.clear();
      images.clear();
    };
  }, [cancel]);

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current || !event.isPrimary || event.button !== 0) return;
    const el = event.currentTarget;
    rewinds.current.get(el)?.();
    delete el.dataset.peeling;
    skipClick.current = false;
    el.setPointerCapture(event.pointerId);
    const image = pictures.current.get(el);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    drag.current = {
      el,
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: el.offsetLeft,
      top: el.offsetTop,
      peel: image && !reduced ? beginPeel(el, image) : undefined,
      lastSound: 0,
      detached: false,
    };
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x,
      dy = event.clientY - d.y;
    if (!skipClick.current && Math.hypot(dx, dy) < 4) return;
    skipClick.current = true;
    if (!d.detached) {
      const progress = d.peel?.pull(dx, dy) ?? 1;
      if (progress < 1) {
        if (Math.abs(progress - d.lastSound) > 0.055) {
          d.lastSound = progress;
          sound();
        }
        return;
      }
      d.detached = true;
      if (d.peel) rewinds.current.set(d.el, d.peel.unfold(dx, dy));
      d.el.dataset.lifted = "";
      sound(true);
    }
    position(d.el, d.left + dx, d.top + dy);
  }
  function release(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    move(event);
    drag.current = null;
    delete d.el.dataset.lifted;
    if (d.detached) setMoved(true);
    else if (skipClick.current && d.peel)
      rewinds.current.set(d.el, d.peel.rewind());
    if (skipClick.current) sound(true);
  }
  function reset() {
    cancel();
    board.current
      ?.querySelectorAll<HTMLButtonElement>(".culture-sticker")
      .forEach((el) => {
        rewinds.current.get(el)?.();
        delete el.dataset.peeling;
        el.style.removeProperty("--spin");
        el.style.removeProperty("left");
        el.style.removeProperty("top");
      });
    setMoved(false);
  }
  return (
    <section
      className="section shell careers-culture"
      id="culture"
      aria-labelledby="culture-title"
      ref={board}
    >
      <div className="culture-board">
        <div className="culture-message">
          <h2 id="culture-title">
            Life At <span className="script-accent">Namexlab</span>
          </h2>
          <p>
            Designers and engineers share rough prototypes early. We try each
            other’s work, question decisions and make the next version together.
          </p>
          <a href="#roles" className="action">
            <ColorLayers />
            Explore roles <ArrowDown size={18} aria-hidden />
          </a>
        </div>
        <span className="peel-hint" aria-hidden>
          Pull to peel
        </span>
        <span className="sr-only" id="sticker-help">
          Pull across the sticker to peel it off, then release to place it. Use
          arrow keys to move, Enter to turn, or Escape to cancel.
        </span>
        {stickers.map(([name, Icon]) => (
          <button
            type="button"
            key={name}
            className="culture-sticker"
            data-round={name === "Smiley" || name === "Flower" || undefined}
            aria-label={name + " sticker"}
            aria-describedby="sticker-help"
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={release}
            onPointerCancel={cancel}
            onLostPointerCapture={cancel}
            onClick={(event) => {
              if (event.detail && skipClick.current) return;
              const el = event.currentTarget;
              el.style.setProperty(
                "--spin",
                parseInt(el.style.getPropertyValue("--spin") || "0") +
                  30 +
                  "deg",
              );
              setMoved(true);
            }}
            onKeyDown={(event) => {
              const el = event.currentTarget;
              const dx =
                Number(event.key === "ArrowRight") -
                Number(event.key === "ArrowLeft");
              const dy =
                Number(event.key === "ArrowDown") -
                Number(event.key === "ArrowUp");
              if (!dx && !dy) return;
              event.preventDefault();
              position(el, el.offsetLeft + dx * 12, el.offsetTop + dy * 12);
              setMoved(true);
            }}
          >
            <Icon />
            <canvas aria-hidden="true" />
          </button>
        ))}
        <button
          type="button"
          className="culture-sound"
          onClick={toggleSound}
          aria-label={muted ? "Enable site sounds" : "Mute site sounds"}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <button
          type="button"
          disabled={!moved}
          className="culture-reset"
          onClick={reset}
        >
          <RotateCcw size={16} aria-hidden />
          Reset stickers
        </button>
      </div>
    </section>
  );
}
