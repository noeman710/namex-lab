"use client";

import { ColorLayers } from "@/components/transitions/color-layers";
import { Tabs } from "radix-ui";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

const colors = ["blue", "violet", "pink", "orange", "yellow", "lime"];
function stepStyle(index: number) {
  const color = colors[index % colors.length];
  return {
    "--step-fill": "var(--sweep-" + color + ")",
    "--step-text": color === "blue" ? "white" : "var(--carbon)",
  } as CSSProperties;
}

export function ProcessScore({
  items,
  label,
}: {
  items: readonly (readonly [string, string])[];
  label: string;
}) {
  return (
    <Tabs.Root
      className="process-score"
      defaultValue="0"
      orientation="vertical"
    >
      <Tabs.List className="process-rail" aria-label={label}>
        {items.map(([title], i) => (
          <Tabs.Trigger style={stepStyle(i)} key={title} value={String(i)}>
            <ColorLayers />
            <span className="process-count" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{title}</span>
            <ArrowRight aria-hidden="true" size="0.8em" />
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {items.map(([title, description], i) => (
        <Tabs.Content
          style={stepStyle(i)}
          key={title}
          value={String(i)}
          className="process-chapter"
        >
          <span aria-hidden="true" className="process-figure">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{title}</h3>
          <p>{description}</p>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
