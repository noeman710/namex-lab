"use client";

import { Popover } from "radix-ui";
import { Play, X } from "lucide-react";
import {
  type Channel,
  editMix,
  preview,
  toggleSound,
  useMix,
  useSound,
  voices,
} from "./sound";
import "./sound-mixer.css";

const labels = { hover: "Hover", click: "Click", transition: "Transitions" };

export function SoundMixer() {
  const on = useSound();
  const mix = useMix();
  return (
    <Popover.Root>
      <Popover.Trigger
        className="corner corner-top-right sound-toggle mix-trigger"
        aria-label="Sound mix"
      >
        Mix
      </Popover.Trigger>
      <Popover.Content
        className="sound-panel"
        aria-label="Sound mix"
        sideOffset={10}
        align="end"
        collisionPadding={12}
      >
        <div className="mix-heading">
          <h2>
            Sound <em>Mix</em>
          </h2>
          <Popover.Close aria-label="Close sound mix">
            <X size={19} />
          </Popover.Close>
        </div>
        <div className="mix-tools">
          <button type="button" aria-pressed={on} onClick={toggleSound}>
            Sound {on ? "on" : "off"}
          </button>
          <button type="button" onClick={() => editMix()}>
            Reset mix
          </button>
        </div>
        {(Object.keys(voices) as Channel[]).map((channel) => {
          const { level, alternate } = mix[channel];
          const label = labels[channel];
          return (
            <section key={channel} className="mix-channel">
              <div>
                <h3>{label}</h3>
                <output>{level}%</output>
              </div>
              <div>
                {voices[channel].map((name, i) => (
                  <button
                    type="button"
                    key={name}
                    aria-pressed={alternate === Boolean(i)}
                    onClick={() => {
                      editMix(channel, { alternate: Boolean(i) });
                      preview(channel);
                    }}
                  >
                    {name}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label={"Preview " + label.toLowerCase()}
                  disabled={!on || !level}
                  onClick={() => preview(channel)}
                >
                  <Play size={15} fill="currentColor" />
                </button>
              </div>
              <input
                aria-label={label + " volume"}
                type="range"
                min="0"
                max="100"
                value={level}
                aria-valuetext={level + "%"}
                onChange={(e) =>
                  editMix(channel, { level: e.target.valueAsNumber })
                }
                onPointerUp={() => preview(channel)}
                onKeyUp={(e) => {
                  if (
                    e.key.startsWith("Arrow") ||
                    ["Home", "End", "PageUp", "PageDown"].includes(e.key)
                  )
                    preview(channel);
                }}
              />
            </section>
          );
        })}
      </Popover.Content>
    </Popover.Root>
  );
}
