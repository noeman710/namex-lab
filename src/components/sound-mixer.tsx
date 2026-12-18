"use client";
import { useMessages } from "@/i18n/client";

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

export function SoundMixer() {
  const t = useMessages().soundMixer;

  const labels = { hover: t.hover, click: t.click, transition: t.transitions };

  const on = useSound();
  const mix = useMix();
  return (
    <Popover.Root>
      <Popover.Trigger
        className="corner corner-top-right sound-toggle mix-trigger"
        aria-label={t.soundMix}
      >
        {t.mix}
      </Popover.Trigger>
      <Popover.Content
        className="sound-panel"
        aria-label={t.soundMix}
        sideOffset={10}
        align="end"
        collisionPadding={12}
      >
        <div className="mix-heading">
          <h2>
            {t.sound} <em>{t.mix}</em>
          </h2>
          <Popover.Close aria-label={t.closeSoundMix}>
            <X size={19} />
          </Popover.Close>
        </div>
        <div className="mix-tools">
          <button type="button" aria-pressed={on} onClick={toggleSound}>
            {on ? t.soundOn : t.soundOff}
          </button>
          <button type="button" onClick={() => editMix()}>
            {t.resetMix}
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
                    key={t.presets[name]}
                    aria-pressed={alternate === Boolean(i)}
                    onClick={() => {
                      editMix(channel, { alternate: Boolean(i) });
                      preview(channel);
                    }}
                  >
                    {t.presets[name]}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label={t.preview + " " + label.toLowerCase()}
                  disabled={!on || !level}
                  onClick={() => preview(channel)}
                >
                  <Play size={15} fill="currentColor" />
                </button>
              </div>
              <input
                aria-label={t.channelVolume.replace("{channel}", label)}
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
