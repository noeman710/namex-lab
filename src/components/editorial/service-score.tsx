"use client";
import { useMessages } from "@/i18n/client";

import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { NavigationLink } from "@/components/transitions/transition-link";
import type { ServiceCard } from "@/data/contracts";
import "./service-score.css";

const artwork = [
  { color: "#c3a2ff", sides: 0, twist: 6, ratio: 0.48 },
  { color: "#92dcff", sides: 4, twist: 3, ratio: 0.87 },
  { color: "#ff936d", sides: 6, twist: -4, ratio: 1 },
  { color: "#ff99ca", sides: 3, twist: 5, ratio: 1 },
  { color: "#d4fa78", sides: 0, twist: -8, ratio: 0.68 },
  { color: "#ffd568", sides: 5, twist: 2, ratio: 1 },
  { color: "#a5efe2", sides: 4, twist: -7, ratio: 0.65 },
];

function ServiceArtwork({ index }: { index: number }) {
  const { sides, twist, ratio } = artwork[index];
  const points = Array.from({ length: sides }, (_, i) => {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    return [100 * Math.cos(angle), 100 * Math.sin(angle)].join(",");
  }).join(" ");

  return (
    <svg className="service-artwork" viewBox="-108 -108 216 216" aria-hidden>
      {Array.from({ length: 25 }, (_, i) => (
        <g
          key={i}
          transform={`rotate(${i * twist}) scale(${1 - i * 0.032}) scale(1 ${ratio})`}
        >
          {sides ? (
            <polygon points={points} vectorEffect="non-scaling-stroke" />
          ) : (
            <circle r="100" vectorEffect="non-scaling-stroke" />
          )}
        </g>
      ))}
    </svg>
  );
}

function numberLabel(value: number) {
  return String(value).padStart(2, "0");
}

export function ServiceScore({ services }: { services: ServiceCard[] }) {
  const t = useMessages().serviceScore;

  return (
    <div className="service-score shell">
      <div className="service-heading">
        <h2>
          {t.core} <span className="script-accent">{t.solutions}</span>
        </h2>
        <NavigationLink className="action" href="/solutions">
          {t.allSolutions} <ArrowUpRight size={16} aria-hidden />
        </NavigationLink>
      </div>
      <ol className="service-stack">
        {services.map((service, i) => {
          const variant = i % artwork.length;
          const next = services[i + 1];
          return (
            <li
              key={service.slug}
              tabIndex={-1}
              style={
                { "--service-color": artwork[variant].color } as CSSProperties
              }
              onFocus={(event) => {
                // Reveal the original position when tabbing back through covered cards.
                if (
                  event.target.matches("a:focus-visible, button:focus-visible")
                ) {
                  event.currentTarget.scrollIntoView({
                    block: "start",
                    behavior: "instant",
                  });
                }
              }}
            >
              <article className="service-poster">
                <div className="service-index" aria-hidden>
                  {numberLabel(i + 1)}{" "}
                  <span>/ {numberLabel(services.length)}</span>
                </div>
                <div className="service-copy">
                  <h3>{service.name}</h3>
                  <p>{service.summary}</p>
                  <NavigationLink
                    href={`/solutions/${service.slug}`}
                    className="action"
                    aria-label={`${t.exploreSolution}, ${service.name}`}
                  >
                    {t.exploreSolution} <ArrowUpRight size={16} aria-hidden />
                  </NavigationLink>
                </div>
                <ServiceArtwork index={variant} />
                {next && (
                  <button
                    type="button"
                    className="service-next"
                    aria-label={`${t.nextSolution}, ${next.name}`}
                    onClick={(event) => {
                      const item =
                        event.currentTarget.closest("li")?.nextElementSibling;
                      if (!(item instanceof HTMLElement)) return;
                      item.focus({ preventScroll: true });
                      item.scrollIntoView({
                        block: "start",
                        behavior: window.matchMedia(
                          "(prefers-reduced-motion: reduce)",
                        ).matches
                          ? "instant"
                          : "smooth",
                      });
                    }}
                  >
                    <ArrowDown size={21} aria-hidden />
                  </button>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
