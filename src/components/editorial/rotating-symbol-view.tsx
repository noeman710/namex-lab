"use client";

import { brandSymbol } from "@/lib/brand-assets";
import { useEffect, useRef } from "react";

const symbolColors = [
  "#00cfff", // cyan
  "#ff5265", // coral
  "#cbfa61", // lime
  "#ff873b", // orange
  "#26e7ae", // mint
  "#ffd354", // gold
  "#ff7aaa", // rose
];

export function RotatingSymbol({ wordmark = false }: { wordmark?: boolean }) {
  const src = wordmark ? "/brand/wordmark.svg" : brandSymbol.src;
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const symbol = canvas.parentElement!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let controller: AbortController | undefined;
    let scene: ReturnType<typeof import("./rotating-symbol").mountSymbol>;
    let timer: number | undefined;
    let remaining: string[] = [];
    let color = "";

    function changeColor() {
      // Show every color once per round, including on the SVG fallback.
      if (!remaining.length) remaining = [...symbolColors];
      const choices = remaining.filter((value) => value !== color);
      color = choices[Math.floor(Math.random() * choices.length)];
      remaining = remaining.filter((value) => value !== color);
      symbol.style.setProperty("--symbol-color", color);
      scene?.setColor(color);
      if (!reduced.matches) {
        timer = window.setTimeout(changeColor, 2800 + Math.random() * 1000);
      }
    }

    function stop() {
      window.clearTimeout(timer);
      controller?.abort();
      scene?.dispose();
      scene = undefined;
    }

    async function sync() {
      stop();
      changeColor();
      if (reduced.matches) return;
      controller = new AbortController();
      const { signal } = controller;
      try {
        const [{ mountSymbol }, response] = await Promise.all([
          import("./rotating-symbol"),
          fetch(src, { signal }),
        ]);
        if (!response.ok) return;
        const svg = await response.text();
        if (!signal.aborted) scene = mountSymbol(canvas, svg, color, wordmark);
      } catch {
        // The masked SVG keeps cycling even if WebGL is unavailable.
      }
    }
    const observer = wordmark
      ? new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            observer?.disconnect();
            void sync();
          },
          { rootMargin: "400px" },
        )
      : null;
    if (observer) observer.observe(canvas);
    else void sync();
    reduced.addEventListener("change", sync);
    return () => {
      observer?.disconnect();
      reduced.removeEventListener("change", sync);
      stop();
    };
  }, [src, wordmark]);

  return (
    <div
      className={
        wordmark
          ? "rotating-symbol footer-symbol"
          : "rotating-symbol hero-symbol"
      }
      aria-hidden="true"
      onPointerMove={(event) => event.stopPropagation()}
    >
      <span style={{ maskImage: `url(${src})` }} />
      <canvas ref={ref} />
    </div>
  );
}
