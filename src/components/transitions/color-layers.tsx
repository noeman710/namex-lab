import type { ComponentProps } from "react";

// DOM order is also paint order, with the white disc on top.
export function ColorLayers() {
  return (
    <span className="color-layers" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

export function TextAnchor({ children, ...props }: ComponentProps<"a">) {
  return (
    <a {...props}>
      <ColorLayers />
      {children}
    </a>
  );
}
