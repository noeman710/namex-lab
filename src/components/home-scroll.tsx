"use client";

import { useEffect } from "react";

export function HomeScroll() {
  useEffect(() => {
    const desktop = matchMedia(
      "(any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const events = new AbortController();
    const { signal } = events;
    let frame = 0;
    let target = 0;
    let position = 0;
    let written = 0;
    let lastFrame = 0;
    let lastInput = -Infinity;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastInput = -Infinity;
    }

    function advance(now: number) {
      frame = 0;
      // Give anchors, focus changes and other native scrolling priority.
      if (Math.abs(window.scrollY - written) > 1) return stop();
      // A late frame should not consume the entire queued gesture at once.
      const elapsed = Math.min(32, Math.max(1, now - lastFrame));
      lastFrame = now;
      const remaining = target - position;
      // Trackpads already supply momentum. Only bridge uneven event spacing.
      if (Math.abs(remaining) < 0.5) position = target;
      else position += remaining * (1 - Math.exp(-elapsed / 32));
      written = Math.round(position);
      window.scrollTo({ top: written, behavior: "instant" });
      if (position !== target) frame = requestAnimationFrame(advance);
    }

    function wheel(event: WheelEvent) {
      const dy = event.deltaY;
      if (
        !desktop.matches ||
        !event.cancelable ||
        event.defaultPrevented ||
        event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        Math.abs(event.deltaX) >= Math.abs(dy) ||
        !(event.target instanceof Element) ||
        !event.target.closest(".portfolio") ||
        event.target.closest(
          "textarea, select, [contenteditable], [role=dialog]",
        )
      )
        return stop();

      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if ((y <= 0 && dy < 0) || (y >= max && dy > 0)) return stop();
      event.preventDefault();
      const now = performance.now();
      const continuing = now - lastInput < 80 && Math.abs(y - written) <= 1;
      if (
        (!frame && !continuing) ||
        Math.abs(y - written) > 1 ||
        (target - position) * dy < 0
      ) {
        // A reversal must start at the visible position, without a glide
        // in the old direction. Retain fractional deltas within a gesture.
        position = target = written = y;
      }
      lastInput = now;
      // Keep precise movements 1:1 and give sustained fast swipes more travel.
      const boost = continuing
        ? Math.min(0.3, Math.max(0, Math.abs(dy) - 32) / 240)
        : 0;
      target = Math.min(max, Math.max(0, target + dy * (1 + boost)));
      if (!frame) {
        lastFrame = now - 8;
        frame = requestAnimationFrame(advance);
      }
    }

    function sync() {
      stop();
      window.removeEventListener("wheel", wheel);
      if (desktop.matches)
        window.addEventListener("wheel", wheel, { passive: false, signal });
    }
    sync();
    for (const event of [
      "pointerdown",
      "touchstart",
      "keydown",
      "resize",
      "blur",
      "popstate",
      "hashchange",
    ]) {
      window.addEventListener(event, stop, { passive: true, signal });
    }
    desktop.addEventListener("change", sync, { signal });
    return () => {
      events.abort();
      stop();
    };
  }, []);
  return null;
}
