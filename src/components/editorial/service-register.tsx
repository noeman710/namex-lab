"use client";
import { useMessages } from "@/i18n/client";

import { memo, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "../transitions/transition-link";
import { ColorLayers } from "../transitions/color-layers";
import type { ServiceCard } from "@/data/contracts";
import "./service-register.css";

// Each print is built by rotating a single off-center outline.
const prints = [
  {
    color: "#c3a2ff",
    count: 54,
    path: "M-27 -58a34 44 0 1 1 68 0a34 44 0 1 1 -68 0",
  },
  {
    color: "#92dcff",
    count: 32,
    twist: 5,
    path: "M-62 -70h100q24 0 24 24v102q0 14 -14 14h-96q-14 0 -14 -14Z",
  },
  { color: "#ff936d", count: 36, path: "M0 -104L58 -68L52 -18L0 -32L-30 -65Z" },
  {
    color: "#ff99ca",
    count: 30,
    path: "M0 -14C-78 -48 -26 -130 10 -91Q36 -63 0 -14Z",
  },
  {
    color: "#d4fa78",
    count: 40,
    path: "M-92 -12C-42 -87 62 -55 95 12C48 -6 -33 66 -92 -12Z",
  },
  {
    color: "#ffd568",
    count: 28,
    twist: -3,
    path: "M0 -104L99 -32L61 84L-61 84L-99 -32Z",
  },
  {
    color: "#a5efe2",
    count: 36,
    path: "M-96 -24C-96 -93 96 93 96 24S-96 45 -96 -24Z",
  },
];

const Print = memo(function Print({ index }: { index: number }) {
  const { path, count, twist } = prints[index % prints.length];
  return (
    <svg
      className="register-print"
      viewBox="-110 -110 220 220"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d={path}
          transform={
            twist
              ? `rotate(${i * twist}) scale(${1 - i * 0.024})`
              : `rotate(${(360 * i) / count})`
          }
        />
      ))}
    </svg>
  );
});

const number = (n: number) => String(n).padStart(2, "0");
const tone = (i: number) =>
  ({ "--print-color": prints[i % prints.length].color }) as CSSProperties;

export function ServiceRegister({ services }: { services: ServiceCard[] }) {
  const t = useMessages().serviceRegister;

  const [selected, select] = useState<string>();
  const index = Math.max(
    0,
    services.findIndex((item) => item.slug === selected),
  );
  if (!services.length) return null;
  return (
    <section
      className="section shell service-register"
      id="services"
      aria-labelledby="solutions-title"
    >
      <div className="register-preview">
        <h2 id="solutions-title" className="section-title" tabIndex={-1}>
          {t.all} <span className="script-accent">{t.solutions}</span>
        </h2>
        <div className="register-art" style={tone(index)} aria-hidden="true">
          <span className="register-count">
            {number(index + 1)} / {number(services.length)}
          </span>
          <span className="register-symbol" />
          <Print key={index} index={index} />
          <span className="register-caption">{services[index].name}</span>
        </div>
      </div>
      <ol className="register-list">
        {services.map(({ name, slug, summary }, i) => (
          <li key={slug}>
            <Link
              href={"/solutions/" + slug}
              style={tone(i)}
              data-selected={i === index}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") select(slug);
              }}
              onFocus={() => select(slug)}
            >
              <span className="register-index" aria-hidden="true">
                {number(i + 1)}
              </span>
              <span className="register-thumb">
                <Print index={i} />
              </span>
              <span className="register-copy">
                <strong>{name}</strong>
                <span className="register-summary">{summary}</span>
              </span>
              <span className="register-arrow sweep-title" aria-hidden="true">
                <ColorLayers />
                <ArrowUpRight strokeWidth={1.7} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
