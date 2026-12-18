"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

// Animate the contents, never the sticky tracks or the links holding fixed cursors.
const targets = [
  "section h2",
  "section > p, section > header > p, section > .prose > p",
  ".partners-window li, .partners-window button, .portfolio-cover, .portfolio-grid .portfolio-item > :is(h3, p)",
  ".studio-intro > :is(p, a), .studio-gallery, .objective-option",
  ".method-track, .campanile-title, .campanile-caption",
  ".careers-banner p, .careers-roles > li, .job-list > *, .case-row",
  ".accordion-item, .register-list > li, .index-list > a, .article-grid > a",
  ".feature-section > .editorial-cover, .feature-section .prose",
  ".story-intro > dl, .story-deck > [role=tablist], .story-panel",
  ".brief-thread, .capability-grid > li, .service-cases li, .service-cover",
  ".service-caption > *, .service-delivery p, .handoff-art",
  ".lab-disciplines > article, .lab-team, .lab-roster li, .lab-culture li, .culture-message p",
  ".cta-inner > div, .footer-post, .footer-directory > nav, .footer-brand",
].join(", ");

export function ScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const active = new Map<Element, Animation>();
    const waiting = new WeakSet<Element>();

    function stop() {
      observer.disconnect();
      for (const animation of active.values()) animation.cancel();
      active.clear();
      for (const el of root.querySelectorAll("[data-ink-reveal]"))
        el.removeAttribute("data-ink-reveal");
    }

    const observer = new IntersectionObserver((entries) => {
      const groups = new Map<Element, number>();
      // Respect visual rows even when a card's caption precedes the next image in the DOM.
      entries.sort(
        (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
      );
      for (const {
        target,
        isIntersecting,
        boundingClientRect: box,
      } of entries) {
        if (!isIntersecting) {
          if (box.top >= innerHeight) waiting.add(target);
          continue;
        }
        // Initial views, history restores and fast jumps should be immediately readable.
        if (
          !waiting.delete(target) ||
          active.has(target) ||
          box.top < innerHeight * 0.24 ||
          target.matches(":focus-within")
        )
          continue;
        const section = target.closest("section, footer") ?? root;
        const heading = target.matches("h2");
        const order = groups.get(section) ?? 0;
        groups.set(section, order + 1);
        const delay = heading ? 0 : Math.min(order, 4) * 65;
        const animation = target.animate(
          [
            { opacity: 0, translate: "0 clamp(56px, 10svh, 110px)" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 760,
            delay,
            easing: "cubic-bezier(.19, .82, .25, 1)",
            fill: "backwards",
          },
        );
        animation.id = "section-rise";
        active.set(target, animation);
        animation.onfinish = () => active.delete(target);
        if (heading && !target.querySelector("a, img, button")) {
          target.setAttribute("data-ink-reveal", "");
        }
      }
    });

    function sync() {
      stop();
      if (!motion.matches) return;
      for (const el of root.querySelectorAll(targets)) {
        if (
          el.closest(
            ".working-track, .campanile-title h2, .photo-hero, .portfolio-opening, .accordion-item h2",
          )
        )
          continue;
        observer.observe(el);
      }
    }
    function focus(event: FocusEvent) {
      for (const [el, animation] of active) {
        if (el.contains(event.target as Node)) animation.finish();
      }
    }
    function clearInk(event: AnimationEvent) {
      if (
        event.animationName === "heading-ink" &&
        event.target instanceof Element
      )
        event.target.removeAttribute("data-ink-reveal");
    }
    sync();
    motion.addEventListener("change", sync);
    root.addEventListener("focusin", focus);
    root.addEventListener("animationend", clearInk);
    return () => {
      stop();
      motion.removeEventListener("change", sync);
      root.removeEventListener("focusin", focus);
      root.removeEventListener("animationend", clearInk);
    };
  }, []);
  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
