"use client";

import { play } from "../sound";
import type { Ref } from "react";
import { Select } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { ColorLayers } from "@/components/transitions/color-layers";

type Props = {
  id: string;
  formatOption?: (value: string) => string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  ref?: Ref<HTMLButtonElement>;
  placeholder?: string;
  allLabel?: string;
  invalid?: boolean;
};

function confirmOption(item: HTMLElement) {
  if (item.hasAttribute("data-picked")) return;
  // Don't make users wait for a second pass after hovering or using the keyboard.
  const elapsed =
    performance.now() - Number(item.dataset.highlightedAt ?? performance.now());
  item
    .closest<HTMLElement>(".studio-options")
    ?.style.setProperty("--sweep-remaining", Math.max(0, 560 - elapsed) + "ms");
  item.dataset.picked = "";
  play("tap");
}

export function StudioSelect({
  id,
  formatOption = (value) => value,
  options,
  value,
  onChange,
  onBlur,
  ref,
  placeholder,
  allLabel,
  invalid,
}: Props) {
  // Radix reserves the empty string for an unselected placeholder.
  const selected = value || allLabel || "";
  return (
    <Select.Root
      value={selected}
      onValueChange={(next) => onChange(next === allLabel ? "" : next)}
    >
      <Select.Trigger
        id={id}
        ref={ref}
        onBlur={onBlur}
        className="studio-select"
        aria-invalid={invalid}
        aria-describedby={invalid ? id + "-error" : undefined}
      >
        <Select.Value placeholder={placeholder}>
          {selected ? formatOption(selected) : undefined}
        </Select.Value>
        <Select.Icon className="studio-select-icon">
          <ColorLayers />
          <ChevronDown size={18} strokeWidth={2.3} />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="studio-options"
          position="popper"
          sideOffset={8}
          collisionPadding={12}
        >
          <Select.Viewport className="studio-options-list">
            {(allLabel ? [allLabel, ...options] : options).map((label) => (
              <Select.Item
                key={label}
                value={label}
                className="studio-option"
                onFocus={(event) => {
                  event.currentTarget.dataset.highlightedAt = String(
                    performance.now(),
                  );
                }}
                onBlur={(event) => {
                  delete event.currentTarget.dataset.highlightedAt;
                }}
                onPointerUp={(event) => {
                  if (event.pointerType === "mouse")
                    confirmOption(event.currentTarget);
                }}
                onClick={(event) => {
                  confirmOption(event.currentTarget);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ")
                    confirmOption(event.currentTarget);
                }}
              >
                <ColorLayers />
                <Select.ItemText>{formatOption(label)}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check size={18} strokeWidth={2.5} aria-hidden />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
