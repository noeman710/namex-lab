"use client";
import { useMessages } from "@/i18n/client";

import { portfolioImage } from "@/lib/portfolio-image";
import { play } from "@/components/sound";
import { trailStickers } from "@/components/stickers";
import Image from "next/image";
import { RotatingSymbol } from "./rotating-symbol-view";
import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import Link from "@/components/transitions/transition-link";
import "./hero-intro.css";

function HeroWordmark() {
  const t = useMessages().portfolioTitle;

  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = ref.current!;
    const link = heading.querySelector("a")!;
    const script = link.querySelector(".script-accent")!;
    const hero = heading.parentElement!;
    const canvas = hero.querySelector<HTMLCanvasElement>(".portfolio-ripple")!;
    const baseline = link.querySelector(".wordmark-baseline")!;
    const source = document.createElement("canvas");
    const context = source.getContext("2d");
    if (!context) return;

    // Align the painted edges of the N and the script b with the header gutters.
    function measureEdge(element: Element, letter: string) {
      const style = getComputedStyle(element);
      context!.letterSpacing = "0px";
      context!.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      return context!.measureText(letter);
    }

    // Use the live inline baseline and font metrics for both runs of text.
    let scale = 1;
    function paintWordmark() {
      const box = canvas.getBoundingClientRect();
      const density = Math.min(2, devicePixelRatio);
      source.width = Math.round(box.width * density);
      source.height = Math.round(box.height * density);
      const ctx = context!;
      ctx.fillStyle = getComputedStyle(link).getPropertyValue("--paper");
      ctx.fillRect(0, 0, source.width, source.height);
      ctx.scale(scale * density, scale * density);
      const y = (baseline.getBoundingClientRect().top - box.top) / scale;
      function draw(element: Element, text: string) {
        const style = getComputedStyle(element);
        ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        ctx.letterSpacing =
          style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
        ctx.fillStyle = style.color;
        ctx.fillText(
          text,
          (element.getBoundingClientRect().left - box.left) / scale,
          y,
        );
      }
      draw(link, link.firstChild!.textContent!);
      draw(script, script.textContent!);
      return source;
    }

    let surface:
      | {
          card: HTMLCanvasElement;
          image: HTMLCanvasElement;
          waveHeight: number;
        }
      | undefined;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      void import("./campanile-ripple").then(({ attachRipple }) => {
        if (cancelled) return;
        dispose = attachRipple(
          hero,
          reduced,
          () => {
            if (document.fonts.status !== "loaded") return;
            surface ??= {
              card: canvas,
              image: paintWordmark(),
              waveHeight: link.getBoundingClientRect().height * 1.1,
            };
            return surface;
          },
          canvas,
        );
      });
    }

    function fit() {
      surface = undefined;
      if (!heading.isConnected || !link.offsetWidth) return;
      const left = -measureEdge(link, "N").actualBoundingBoxLeft;
      const end = measureEdge(script, "b");
      const right = end.width - end.actualBoundingBoxRight;
      scale = heading.clientWidth / (link.offsetWidth - left - right);
      link.style.transform = `scale(${scale}) translateX(${-left}px)`;
    }

    const observer = new ResizeObserver(fit);
    observer.observe(hero);
    observer.observe(heading);
    observer.observe(link);
    void document.fonts.ready.then(fit);
    return () => {
      cancelled = true;
      dispose?.();
      observer.disconnect();
    };
  }, []);

  return (
    <h1 ref={ref} data-title aria-label="Namex-lab">
      <Link href="/work" aria-label={t.namexLabExploreOurWork}>
        <span className="hero-name">Namex-</span>
        <span className="script-accent">lab</span>
        <span className="wordmark-baseline" aria-hidden="true" />
      </Link>
    </h1>
  );
}

// Avoid fetching the entire mouse trail on touch-only devices.
const trailQuery =
  "(any-pointer: fine) and (prefers-reduced-motion: no-preference)";
function subscribeTrail(update: () => void) {
  const media = matchMedia(trailQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function PortfolioTitle({ covers }: { covers: string[] }) {
  const t = useMessages().portfolioTitle;

  const showCards = useSyncExternalStore(
    subscribeTrail,
    () => matchMedia(trailQuery).matches,
    () => false,
  );
  const last = useRef({
    x: -1000,
    y: -1000,
    index: 0,
    card: null as HTMLElement | null,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.heroIntro) return;
    const events = new AbortController();
    const { signal } = events;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function finish() {
      delete root.dataset.heroIntro;
      events.abort();
    }
    // Never hold back interaction or replay the scene on a history restore.
    if (window.scrollY > 0 || motion.matches) finish();
    for (const type of [
      "wheel",
      "scroll",
      "pointerdown",
      "keydown",
      "pagehide",
    ]) {
      window.addEventListener(type, finish, { signal, passive: true });
    }
    motion.addEventListener("change", finish, { signal });
    document.addEventListener(
      "animationend",
      (event) => {
        if (
          event.animationName === "hero-copy-in" &&
          event.target instanceof Element &&
          event.target.matches(".portfolio-opening p span:last-child")
        )
          finish();
      },
      { signal },
    );
    return () => events.abort();
  }, []);

  function showTrail(event: PointerEvent<HTMLElement>) {
    if (
      event.pointerType !== "mouse" ||
      event.buttons !== 0 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const { clientX: x, clientY: y, currentTarget } = event;
    const prev = last.current;
    if (Math.hypot(x - prev.x, y - prev.y) < 88) return;

    // Cycle the two sets independently so every project and sticker gets a turn.
    const sticker = prev.index % 2 === 1;
    const cards = currentTarget.querySelectorAll<HTMLElement>(
      sticker ? ".trail-sticker" : ".trail-image",
    );
    const card = cards[Math.floor(prev.index / 2) % cards.length];
    if (!card) return;

    const previous = prev.card;
    if (previous?.getAnimations().length) {
      // Shrink independently of the entrance transform, even during fast swipes.
      previous.animate(
        [{ scale: "1" }, { scale: "0.45", offset: 0.4 }, { scale: "0.1" }],
        { duration: 1200, easing: "ease-out" },
      );
    }

    const box = currentTarget.getBoundingClientRect();
    card.style.left = x - box.left + "px";
    card.style.top = y - box.top + "px";
    card.style.zIndex = String(prev.index + 1);
    card.getAnimations().forEach((animation) => animation.cancel());
    card.animate(
      [
        { opacity: 0, transform: "scale(.1)", easing: "ease-out" },
        { opacity: 1, transform: "scale(1)", offset: 0.25 },
        {
          opacity: 1,
          transform: "scale(1)",
          offset: 0.6,
          easing: "ease-in-out",
        },
        { opacity: 0, transform: "scale(.1)" },
      ],
      { duration: 1200 },
    );
    if (sticker) {
      const direction = x < prev.x ? -1 : 1;
      card.animate(
        { rotate: [38, -6, 0].map((angle) => angle * direction + "deg") },
        { duration: 400, easing: "ease-out" },
      );
    }
    play(sticker ? "sticker" : "photo", (2 * (x - box.left)) / box.width - 1);
    last.current = { x, y, index: prev.index + 1, card };
  }

  return (
    <section
      id="intro"
      className="portfolio-opening"
      onPointerMoveCapture={showTrail}
      onPointerLeave={() => {
        last.current.x = -1000;
      }}
    >
      <RotatingSymbol />
      <HeroWordmark />
      <canvas className="portfolio-ripple" aria-hidden="true" />
      <p>
        <span>{t.weDesignAndBuildDigitalProducts}</span>{" "}
        <span>{t.thatMakeComplexTasksFeelSimple}</span>{" "}
        <span>{t.forThePeopleWhoUseThem}</span>
      </p>
      {showCards && (
        <div className="portfolio-trail" aria-hidden="true">
          {covers.map((image, index) => (
            <Image
              className="trail-image"
              key={index}
              src={portfolioImage(image)}
              width={240}
              height={170}
              unoptimized
              loading="eager"
              alt=""
            />
          ))}
          {trailStickers.map(([name, Icon]) => (
            <span key={name} className="trail-sticker" data-sticker={name}>
              <Icon />
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
