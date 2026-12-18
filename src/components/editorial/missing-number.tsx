"use client";

import { ColorLayers } from "../transitions/color-layers";

function Four() {
  return (
    <svg viewBox="0 0 205 240" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M0 151 116 0H173V148H205V189H173V240H126V189H0ZM52 148H126V51Z"
      />
    </svg>
  );
}

export function MissingNumber() {
  return (
    <div
      className="missing-number"
      role="img"
      aria-label="404"
      onPointerMove={({ currentTarget, clientX, clientY }) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const box = currentTarget.getBoundingClientRect();
        const x = (clientX - box.left) / box.width - 0.5;
        const y = (clientY - box.top) / box.height - 0.5;
        currentTarget.style.setProperty("--trail-x", x * 5 + "%");
        currentTarget.style.setProperty("--trail-y", y * 8 + "%");
        currentTarget.style.setProperty("--turn", x * 180 + "deg");
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--trail-x");
        currentTarget.style.removeProperty("--trail-y");
        currentTarget.style.removeProperty("--turn");
      }}
    >
      <Four />
      <ColorLayers />
      <Four />
    </div>
  );
}
