"use client";

import { ColorLayers } from "@/components/transitions/color-layers";
import { Accordion as Radix } from "radix-ui";
import { useState } from "react";
import { Plus } from "lucide-react";

export function Accordion({
  items,
}: {
  items: ReadonlyArray<readonly [string, string]>;
}) {
  const [open, setOpen] = useState("");
  return (
    <Radix.Root
      type="single"
      collapsible
      className="accordion"
      value={open}
      onValueChange={setOpen}
    >
      {items.map(([title, content], index) => (
        <Radix.Item
          key={title}
          value={title}
          className="accordion-item sweep-card"
        >
          <ColorLayers />
          <Radix.Header>
            <Radix.Trigger className="accordion-trigger">
              <span className="accordion-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{title}</span>
              <Plus size={22} aria-hidden="true" />
            </Radix.Trigger>
          </Radix.Header>
          <Radix.Content
            forceMount
            className="accordion-content"
            inert={open !== title}
          >
            <div className="accordion-reveal">
              <div>
                <p>{content}</p>
              </div>
            </div>
          </Radix.Content>
        </Radix.Item>
      ))}
    </Radix.Root>
  );
}
