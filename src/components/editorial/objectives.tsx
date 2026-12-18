"use client";
import { useLocale, useMessages } from "@/i18n/client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { objectives } from "@/content/objectives";
import { NavigationLink } from "../transitions/transition-link";
import "./objectives.css";

type Art = (typeof objectives)[number]["art"];

function ObjectiveArt({ art }: { art: Art }) {
  return (
    <svg
      className="objective-art"
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {Array.from({ length: 16 }, (_, i) => {
        switch (art) {
          case "launch":
            return (
              <ellipse
                key={i}
                rx="88"
                ry="32"
                transform={`rotate(${i * 11.25})`}
              />
            );
          case "layers":
            return (
              <rect
                key={i}
                x="-48"
                y="-48"
                width="96"
                height="96"
                rx="9"
                transform={`translate(0 ${i * 6 - 45}) scale(1.2 .6) rotate(45)`}
              />
            );
          case "focus":
            return (
              <circle key={i} r={87 - i * 4.4} cx={i * 2.5} cy={-i * 2.5} />
            );
          case "orbit":
            return (
              <rect
                key={i}
                x="-60"
                y="-60"
                width="120"
                height="120"
                rx="18"
                transform={`rotate(${i * 7}) scale(${1 - i * 0.047})`}
              />
            );
          case "spark":
            return (
              <path
                key={i}
                d="M0 -16 Q-22 -50 0 -90 Q22 -50 0 -16Z"
                transform={`rotate(${i * 22.5})`}
              />
            );
        }
      })}
    </svg>
  );
}

export function Objectives() {
  const { objectives: t, choices } = useMessages();
  const locale = useLocale();

  const [active, setActive] = useState(0);

  return (
    <section
      id="objectives"
      className="section shell objectives"
      aria-labelledby="objectives-title"
    >
      <h2 className="section-title" id="objectives-title">
        {t.whatDoYouWantTo} <span className="script-accent">{t.build}</span>
      </h2>
      <div className="objective-options">
        {objectives.map(({ label, href, art, preview, previewFr }, index) => (
          <div
            key={art}
            data-art={art}
            data-selected={active === index}
            className="objective-option"
            onPointerMove={(event) => {
              if (
                active !== index &&
                event.pointerType === "mouse" &&
                matchMedia("(min-width: 1000px)").matches
              )
                setActive(index);
            }}
            onFocus={(event) => {
              if (event.target.matches(":focus-visible")) setActive(index);
            }}
          >
            <button
              type="button"
              className="objective-select"
              aria-expanded={active === index}
              aria-controls={`preview-${art}`}
              aria-disabled={active === index}
              onClick={() => setActive(index)}
            >
              <span className="objective-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <ObjectiveArt art={art} />
              <span className="objective-label">{choices[label]}</span>
            </button>
            <p id={`preview-${art}`} hidden={active !== index}>
              {locale === "fr" ? previewFr : preview}
            </p>
            <NavigationLink
              className="objective-link"
              href={href}
              aria-label={choices[label]}
            >
              <ArrowUpRight aria-hidden size={22} />
            </NavigationLink>
          </div>
        ))}
      </div>
    </section>
  );
}
