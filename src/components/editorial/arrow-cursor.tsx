"use client";

import { useId, useRef, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export function useArrowCursor(title: string) {
  const orbit = useId();
  const cursor = useRef<HTMLSpanElement>(null);
  const repeats = title.length > 8 ? 3 : 4;

  function follow(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !cursor.current) return;
    // Individual translate runs before scale, so the hotspot never scales from (0,0).
    cursor.current.style.translate = `calc(${event.clientX}px - 50%) calc(${event.clientY}px - 50%)`;
    if (!event.currentTarget.hasAttribute("data-tracking")) {
      // Keep the lettering on the same rotation phase when changing cards.
      cursor.current.style.setProperty(
        "--orbit-delay",
        `-${performance.now() % 12000}ms`,
      );
      event.currentTarget.dataset.tracking = "";
    }
  }

  function hide(event: PointerEvent<HTMLElement>) {
    delete event.currentTarget.dataset.tracking;
  }

  return {
    handlers: {
      onPointerEnter: follow,
      onPointerMove: follow,
      onPointerLeave: hide,
      onPointerCancel: hide,
    },
    cursor: (
      <span ref={cursor} className="work-cursor" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="work-orbit">
          <defs>
            <path id={orbit} d="M60 16a44 44 0 1 1 0 88a44 44 0 1 1 0-88Z" />
          </defs>
          {Array.from({ length: repeats }, (_, i) => (
            <g key={i} transform={`rotate(${(360 * i) / repeats} 60 60)`}>
              <path d="M60 8Q60.5 11.5 64 12Q60.5 12.5 60 16Q59.5 12.5 56 12Q59.5 11.5 60 8Z" />
              <text textAnchor="middle">
                <textPath href={`#${orbit}`} startOffset={`${50 / repeats}%`}>
                  {title}
                </textPath>
              </text>
            </g>
          ))}
        </svg>
        <ArrowUpRight strokeWidth={1.8} />
      </span>
    ),
  };
}
