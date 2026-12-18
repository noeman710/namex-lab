"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useArrowCursor } from "./arrow-cursor";
import Link from "../transitions/transition-link";

export function PortfolioGrid({
  children,
  className = "portfolio-grid",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = ref.current!;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = document.createElement("canvas");
    canvas.className = "portfolio-ripple";
    canvas.setAttribute("aria-hidden", "true");
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("./campanile-ripple").then(({ attachRipple }) => {
      if (cancelled) return;
      // Move one WebGL surface between covers, including during a fade.
      dispose = attachRipple(
        grid,
        reduced,
        (target) => {
          const card = target.closest<HTMLElement>(".portfolio-media");
          const image = card?.querySelector("img");
          if (!card || !image?.naturalWidth) return;
          if (canvas.parentElement !== card) card.append(canvas);
          return { card, image };
        },
        canvas,
      );
    });
    return () => {
      cancelled = true;
      dispose?.();
      canvas.remove();
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

type Props = { href: string; title: string; children: ReactNode };

export function PortfolioItem({ href, title, children }: Props) {
  const { handlers, cursor } = useArrowCursor(title);
  return (
    <Link href={href} className="portfolio-item" {...handlers}>
      {children}
      {cursor}
    </Link>
  );
}
