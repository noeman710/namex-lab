"use client";
import { useMessages } from "@/i18n/client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Shuffle } from "lucide-react";
import { ColorLayers, TextAnchor } from "@/components/transitions/color-layers";
import Image from "next/image";
import "./partners.css";

import { partners } from "@/content/partners";

const smallScreen = "(max-width: 900px)";
function subscribeToWidth(update: () => void) {
  const media = matchMedia(smallScreen);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function Partners() {
  const t = useMessages().partners;

  const [brands, setBrands] =
    useState<readonly (typeof partners)[number][]>(partners);
  const grid = useRef<HTMLUListElement>(null);
  const positions = useRef(new Map<HTMLElement, DOMRect>());

  const compact = useSyncExternalStore(
    subscribeToWidth,
    () => matchMedia(smallScreen).matches,
    () => false,
  );

  const split = Math.ceil(brands.length / 2);
  const rows = [brands.slice(0, split), brands.slice(split)];

  function tile(
    [name, ...files]: (typeof partners)[number],
    index: number,
    copy = false,
  ) {
    return (
      <li
        key={copy ? `copy-${name}` : name}
        className="sweep-card"
        aria-hidden={copy || undefined}
        data-slot={index + 1}
      >
        <ColorLayers />
        <span className="partner-mark">
          {files.map((file, i) => (
            <Image
              key={file}
              src={`/partners/${file}`}
              alt={i === 0 ? name : ""}
              width={150}
              height={44}
              unoptimized
            />
          ))}
        </span>
      </li>
    );
  }

  function shuffle() {
    const next = [...brands];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const tile of grid.current!.querySelectorAll("li")) {
        positions.current.set(tile, tile.getBoundingClientRect());
      }
    }
    setBrands(next);
  }

  useLayoutEffect(() => {
    // Measure before starting any animations so rapid shuffles continue in place.
    const moves = Array.from(positions.current, ([tile, before]) => {
      tile
        .getAnimations()
        .find((a) => a.id === "partner-shuffle")
        ?.cancel();
      return { tile, before };
    });
    positions.current.clear();
    const ends = moves.map(({ tile }) => tile.getBoundingClientRect());
    moves.forEach(({ tile, before }, i) => {
      const dx = before.left - ends[i].left;
      const dy = before.top - ends[i].top;
      if (!dx && !dy) return;
      tile.animate(
        [
          { transform: `translate(${dx}px,${dy}px)` },
          { transform: `translate(${dx * 0.5}px,${dy * 0.5}px) scale(.78)` },
          { transform: "none" },
        ],
        {
          id: "partner-shuffle",
          duration: 620,
          easing: "cubic-bezier(.45,0,.18,1)",
        },
      );
    });
  }, [brands]);

  return (
    <section
      id="partners"
      className="partners shell"
      aria-labelledby="partners-title"
    >
      <h2 className="partners-heading" id="partners-title">
        {t.brandsFeaturedBy}{" "}
        <TextAnchor href="#intro">
          Namex<span className="script-accent">lab</span>
        </TextAnchor>
      </h2>
      <div className="partners-window">
        <button
          type="button"
          className="partner-shuffle"
          aria-label={t.shuffleBrands}
          onClick={shuffle}
        >
          <ColorLayers />
          <Shuffle aria-hidden="true" />
          {t.shuffle}
        </button>
        {compact ? (
          rows.map((row, i) => (
            <ul className="partner-row" key={i}>
              {row.map((brand, j) => tile(brand, j + i * split))}
              {row.map((brand, j) => tile(brand, j + i * split, true))}
            </ul>
          ))
        ) : (
          <ul ref={grid}>{brands.map((brand, i) => tile(brand, i))}</ul>
        )}
      </div>
    </section>
  );
}
