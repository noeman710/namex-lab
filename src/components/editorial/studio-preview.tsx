"use client";

import { play } from "../sound";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { brandSymbol } from "@/lib/brand-assets";
import { ColorLayers } from "../transitions/color-layers";
import { Action } from "../ui";
import "./studio-preview.css";

const prints = [
  {
    image: "careers",
    caption: "From the first sketch",
    alt: "Two designers reviewing prints at a sunlit desk",
  },
  {
    image: "solutions",
    caption: "Testing the pieces",
    alt: "An arrangement of translucent blue geometric forms",
  },
  {
    image: "lab",
    caption: "Ready for launch",
    alt: "A figure climbing a sweeping steel staircase",
  },
];

export function StudioPreview() {
  const [current, setCurrent] = useState(0);
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null);

  function turn(direction: number) {
    setCurrent((index) => (index + direction + prints.length) % prints.length);
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      play("tap");
      turn(dx < 0 ? 1 : -1);
    }
  }

  return (
    <section
      id="lab"
      className="studio-preview shell"
      aria-labelledby="studio-intro"
    >
      <div className="studio-intro">
        <h2 id="studio-intro">
          <span className="script-accent">Hello there,</span> we’re Namexlab
        </h2>
        <p>
          Our designers and engineers work with your team from the first sketch
          to launch.
        </p>
        <Action href="/the-lab" kind="text">
          Meet the lab
        </Action>
      </div>
      <div
        className="studio-gallery"
        role="group"
        aria-label="Studio illustrations"
      >
        <div
          className="studio-prints"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            gesture.current = {
              id: event.pointerId,
              x: event.clientX,
              y: event.clientY,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerUp={finishSwipe}
          onPointerCancel={() => {
            gesture.current = null;
          }}
        >
          {prints.map(({ image, caption, alt }, index) => (
            <figure
              key={image}
              data-depth={(index - current + prints.length) % prints.length}
              aria-hidden={current !== index}
            >
              <Image
                src={`/images/portfolio/${image}.webp`}
                width={800}
                height={600}
                sizes="(max-width: 760px) 70vw, 34vw"
                alt={alt}
                draggable={false}
              />
              <figcaption className="script-accent">{caption}</figcaption>
            </figure>
          ))}
          <span className="studio-seal" aria-hidden="true">
            <Image {...brandSymbol} alt="" draggable={false} />
          </span>
        </div>
        <div className="studio-controls">
          <button
            type="button"
            onClick={() => turn(-1)}
            aria-label="Previous illustration"
          >
            <ColorLayers />
            <ArrowLeft size={19} aria-hidden />
          </button>
          <span aria-live="polite" aria-atomic="true">
            <span className="sr-only">{prints[current].caption}, </span>
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(prints.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => turn(1)}
            aria-label="Next illustration"
          >
            <ColorLayers />
            <ArrowRight size={19} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
