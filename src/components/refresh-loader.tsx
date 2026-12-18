"use client";
import { useMessages } from "@/i18n/client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { finishLoaderAudio, startLoaderAudio } from "./sound";
import { brandSymbol } from "@/lib/brand-assets";
import { ColorLayers } from "./transitions/color-layers";
import { stickers } from "./stickers";

export function RefreshLoader() {
  const t = useMessages().refreshLoader;

  const counter = useRef<HTMLSpanElement>(null);
  const indicator = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const meter = indicator.current;
    const site = document.getElementById("site-shell");
    root.dataset.hydrated = "true";
    // Hydration adds the supporting services scroll runway above this anchor.
    if (
      location.pathname === "/" &&
      location.hash === "#core" &&
      (
        performance.getEntriesByType("navigation")[0] as
          PerformanceNavigationTiming | undefined
      )?.type !== "back_forward"
    ) {
      document.getElementById("core")?.scrollIntoView({ behavior: "instant" });
    }
    if (!root.dataset.refreshLoading || !meter || !site) return;

    const loader = meter.closest<HTMLElement>(".refresh-loader")!;
    root.dataset.refreshLoading = "active";
    site.inert = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let frame = 0;
    let finished = false;
    let readyAt = 0;
    let stopListening: (() => void) | undefined;

    function release() {
      if (finished) return;
      finished = true;
      stopListening?.();
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.removeEventListener("load", ready);
      loader.removeEventListener("animationend", onReveal);
      site!.inert = false;
      delete root.dataset.refreshLoading;
      window.removeEventListener("keydown", escape);
      window.removeEventListener("wheel", release);
      window.removeEventListener("pointerdown", release);
    }
    function onReveal(event: AnimationEvent) {
      if (
        event.target === loader &&
        event.animationName === "refresh-reveal" &&
        event.elapsedTime > 0
      )
        release();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") release();
    }

    // Start immediately, but reserve the end of the sweep for actual readiness.
    async function ready() {
      await document.fonts.ready;
      if (!finished) readyAt = performance.now();
    }
    if (document.readyState === "complete") void ready();
    else window.addEventListener("load", ready, { once: true });

    function draw(now: number) {
      const elapsed = Math.max(0, now - start);
      const duration = 1250;
      const hold = duration * 0.78;
      const waiting = Math.max(0, (readyAt || now) - start - hold);
      const time = elapsed - waiting;
      if (reduced.matches) {
        if (readyAt) return release();
      } else {
        const progress = Math.min(1, time / duration);
        const percent = String(Math.floor(progress * 100));
        loader.style.setProperty("--fill", String(progress));
        if (meter!.getAttribute("aria-valuenow") !== percent) {
          meter!.setAttribute("aria-valuenow", percent);
          if (counter.current) counter.current.textContent = percent;
        }
        if (time >= duration + 100) {
          loader.addEventListener("animationend", onReveal);
          root.dataset.refreshLoading = "revealing";
          stopListening?.();
          stopListening = undefined;
          finishLoaderAudio();
          return;
        }
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame((now) => {
      if (!reduced.matches) stopListening = startLoaderAudio();
      draw(now);
    });
    // A stalled asset must never trap visitors behind the loader.
    const timeout = window.setTimeout(release, 10000);
    window.addEventListener("keydown", escape);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("pointerdown", release);
    return () => {
      const interrupted = !finished;
      release();
      if (interrupted) root.dataset.refreshLoading = "pending";
    };
  }, []);

  return (
    <div
      className="refresh-loader"
      style={{ "--symbol": `url(${brandSymbol.src})` } as CSSProperties}
    >
      <ColorLayers />
      <div className="refresh-print" aria-hidden="true">
        <div className="refresh-title">
          Namex-<span className="script-accent">lab</span>
        </div>
        {stickers.map(([name, Sticker], index) => (
          <div
            className="refresh-sticker"
            data-sticker={name}
            key={name}
            style={{ "--order": index } as CSSProperties}
          >
            <Sticker />
          </div>
        ))}
      </div>
      <div className="refresh-capsule">
        <div
          className="refresh-meter"
          ref={indicator}
          role="progressbar"
          aria-label={t.loadingPage}
          aria-valuenow={0}
        >
          <ColorLayers />
        </div>
        <div className="refresh-track" aria-hidden="true" />
        <span className="refresh-count" aria-hidden="true">
          <span ref={counter}>0</span>%
        </span>
      </div>
    </div>
  );
}
