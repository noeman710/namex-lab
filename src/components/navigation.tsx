"use client";
import { useMessages } from "@/i18n/client";

import { palette, play, toggleSound, useSiteAudio, useSound } from "./sound";
import { LanguageSwitch } from "./language-switch";
import { SoundMixer } from "./sound-mixer";
import Image from "next/image";
import { portfolioImage } from "@/lib/portfolio-image";
import { menuStickers } from "./stickers";
import { ColorLayers, TextAnchor } from "@/components/transitions/color-layers";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Dialog } from "radix-ui";
import { ArrowUpRight, Send } from "lucide-react";
import { usePathname } from "next/navigation";
import { NavigationLink } from "@/components/transitions/transition-link";
import { Brand } from "./ui";
import type { ServiceCard } from "@/data/contracts";
import { email, linkedIn, navigation } from "@/content/studio";

const artwork: Record<string, string> = {
  "/": "home",
  "/solutions": "solutions",
  "/the-lab": "lab",
  "/insights": "journal",
  "/careers": "careers",
  "/contact": "contact",
};

type MenuService = Pick<ServiceCard, "slug" | "name">;

const cardStickers: Record<string, keyof typeof menuStickers> = {
  "/": "Smile",
  "/solutions": "Code",
  "/work": "Pointer",
  "/the-lab": "Orbit",
  "/insights": "Pencil",
  "/careers": "Star",
  "/contact": "Flower",
  "/solutions/saas-development": "Code",
  "/solutions/digital-solutions": "Pointer",
  "/solutions/blockchain": "Orbit",
  "/solutions/strategy-design": "Pencil",
  "/solutions/web-experiences": "Pointer",
  "/solutions/growth-marketing": "Star",
  "/solutions/immersive-experiences": "Orbit",
};

function MenuPreview({
  pageLabel,
  workImage,
  href,
  services,
}: {
  href: string;
  workImage: string;
  services: MenuService[];
  pageLabel?: string;
}) {
  const t = useMessages().navigation;

  const service = services.find((item) => "/solutions/" + item.slug === href);
  const art =
    href === "/work" ? workImage : (service?.slug ?? artwork[href] ?? "home");
  const label = service?.name ?? pageLabel ?? t.home;
  const sticker = cardStickers[href] ?? "Smile";
  const Sticker = menuStickers[sticker];
  return (
    <div className="menu-preview" aria-hidden="true">
      <div className="menu-stack">
        <div key={href} className="menu-print">
          <div className="menu-art" data-art={art}>
            {href === "/" ? (
              <span className="menu-monogram" />
            ) : href === "/contact" ? (
              <Send strokeWidth={1.35} />
            ) : (
              <Image
                src={portfolioImage(art)}
                fill
                sizes="(max-width: 760px) 35vw, 26vw"
                alt=""
                loading="eager"
              />
            )}
          </div>
          <span
            className="menu-caption script-accent"
            data-long={label.length > 14 || undefined}
          >
            {label}
          </span>
          <div className="menu-sticker" data-sticker={sticker}>
            <Sticker />
          </div>
        </div>
      </div>
    </div>
  );
}

function SoundToggle() {
  const t = useMessages().navigation;

  const on = useSound();
  return (
    <button
      className="corner corner-top-right sound-toggle"
      type="button"
      aria-label={t.soundEffects}
      aria-pressed={on}
      title={on ? t.muteSound : t.enableSound}
      onClick={toggleSound}
    >
      {palette.map((color) => (
        <span
          aria-hidden="true"
          key={color}
          style={{ backgroundColor: "var(--sweep-" + color + ")" }}
        />
      ))}
    </button>
  );
}

function pickMenuColor(link: HTMLElement) {
  const index = Math.floor(Math.random() * palette.length);
  const color = palette[index];
  play("pop", index);
  link.toggleAttribute("data-dark-fill", color === "blue");
  link.style.setProperty("--menu-fill", `var(--sweep-${color})`);
  link.style.setProperty(
    "--menu-ink",
    color === "blue" ? "white" : "var(--carbon)",
  );
}

function MenuMark() {
  return (
    <span className="menu-mark" aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

export function Header({
  services,
  workImage,
}: {
  services: MenuService[];
  workImage: string;
}) {
  const { navigation: t, links } = useMessages();

  useSiteAudio();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [portal, setPortal] = useState<HTMLElement | null>(null);
  const leaving = useRef(false);
  const preview = useRef<HTMLDivElement>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const primaryLinks = [
    { href: "/", label: t.home },
    { href: "/solutions", label: t.solutions },
    ...navigation(links).map((link) =>
      link.href === "/work" ? { ...link, label: t.ourWork } : link,
    ),
    { href: "/contact", label: t.contact },
  ];

  const active = primaryLinks.find(
    ({ href }) => href === path || path.startsWith(href + "/"),
  );
  const shown =
    highlight ??
    (services.some((item) => path === "/solutions/" + item.slug)
      ? path
      : (active?.href ?? "/"));
  function previewEvents(href: string, randomFill = true) {
    return {
      "data-color-hover": randomFill || undefined,
      onPointerEnter: (event: React.PointerEvent<HTMLElement>) => {
        if (randomFill) pickMenuColor(event.currentTarget);
        if (event.pointerType === "mouse") setHighlight(href);
      },
      onFocus: (event: React.FocusEvent<HTMLElement>) => {
        if (
          randomFill &&
          event.currentTarget.matches(":focus-visible") &&
          !event.currentTarget.matches(":hover")
        )
          pickMenuColor(event.currentTarget);
        setHighlight(href);
      },
    };
  }

  useLayoutEffect(() => {
    if (!portal) return;
    function syncHeader() {
      // Separate thresholds keep the header steady near the top.
      if (window.scrollY > 64) portal!.toggleAttribute("data-compact", true);
      else if (window.scrollY < 16)
        portal!.toggleAttribute("data-compact", false);
    }
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, [portal]);

  function closeFor(href: string, event: { preventDefault(): void }) {
    leaving.current = href !== path;
    if (open) play("close");
    setOpen(false);
    if (
      href === path &&
      location.hash &&
      (href === "/" || href === "/solutions")
    ) {
      event.preventDefault();
      history.replaceState(history.state, "", "#intro");
      window.scrollTo({ top: 0 });
    }
  }
  const current = (href: string) =>
    path === href
      ? "page"
      : href !== "/" && path.startsWith(href + "/")
        ? "location"
        : undefined;

  return (
    <header className="corner-frame" ref={setPortal}>
      <div className="corner corner-top-left">
        <NavigationLink
          href="/#intro"
          aria-label={t.namexlabHome}
          onNavigate={(event) => closeFor("/#intro", event)}
        >
          <Brand />
        </NavigationLink>
      </div>
      <nav className="portfolio-nav" aria-label={t.portfolio}>
        <NavigationLink href={path === "/" ? "#selected-work" : "/work"}>
          <span>{t.work}</span>
        </NavigationLink>
        <NavigationLink href={path === "/" ? "#lab" : "/the-lab"}>
          <span>{t.about}</span>
        </NavigationLink>
        <NavigationLink href="/contact">
          <span>{t.contact}</span>
        </NavigationLink>
      </nav>
      <SoundToggle />
      <Dialog.Root
        open={open}
        onOpenChange={(next) => {
          if (next) setHighlight(null);
          play(next ? "open" : "close");
          setOpen(next);
        }}
      >
        <Dialog.Trigger
          className="corner corner-top-right menu-trigger"
          aria-label={t.openMenu}
        >
          <ColorLayers />
          <MenuMark />
        </Dialog.Trigger>
        {portal && (
          <Dialog.Portal container={portal}>
            <Dialog.Content
              className="site-menu"
              aria-describedby={undefined}
              onCloseAutoFocus={(event) => {
                if (leaving.current) event.preventDefault();
                leaving.current = false;
              }}
            >
              <ColorLayers />
              <Dialog.Title className="sr-only">{t.siteMenu}</Dialog.Title>
              <Dialog.Close
                className="corner corner-top-right menu-trigger menu-close"
                aria-label={t.closeMenu}
              >
                <ColorLayers />
                <MenuMark />
              </Dialog.Close>
              <LanguageSwitch />
              <SoundMixer />
              <div
                className="site-menu-scroll"
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse" || !preview.current) return;
                  preview.current.style.setProperty(
                    "--menu-x",
                    String(event.clientX / innerWidth - 0.5),
                  );
                  preview.current.style.setProperty(
                    "--menu-y",
                    String(event.clientY / innerHeight - 0.5),
                  );
                }}
                onFocusCapture={(event) => {
                  // Keyboard users can tab directly to a link during the opening sweep.
                  if (!event.target.matches(":focus-visible")) return;
                  event.currentTarget.parentElement
                    ?.getAnimations({ subtree: true })
                    .forEach((animation) => {
                      if (
                        animation instanceof CSSAnimation &&
                        animation.animationName.startsWith("menu-")
                      )
                        animation.finish();
                    });
                }}
              >
                <div className="site-menu-layout">
                  <nav className="menu-primary" aria-label={t.mainNavigation}>
                    <ol>
                      {primaryLinks.map(({ href, label }, index) => (
                        <li
                          className="menu-row"
                          key={href}
                          style={{ "--menu-index": index } as CSSProperties}
                        >
                          <NavigationLink
                            href={href}
                            {...previewEvents(href)}
                            aria-current={current(href)}
                            onNavigate={(event) => closeFor(href, event)}
                          >
                            <span className="menu-number" aria-hidden="true">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{label}</span>
                          </NavigationLink>
                        </li>
                      ))}
                    </ol>
                  </nav>
                  <div className="menu-stage" ref={preview}>
                    <MenuPreview
                      pageLabel={
                        primaryLinks.find((link) => link.href === shown)?.label
                      }
                      workImage={workImage}
                      href={shown}
                      services={services}
                    />
                  </div>
                  <nav className="menu-secondary" aria-label={t.services}>
                    <p>{t.services}</p>
                    <ul>
                      {services.map(({ slug, name }, index) => {
                        const href = "/solutions/" + slug;
                        return (
                          <li
                            key={slug}
                            style={
                              { "--service-index": index } as CSSProperties
                            }
                          >
                            <NavigationLink
                              href={href}
                              {...previewEvents(href)}
                              aria-current={current(href)}
                              onNavigate={(event) => closeFor(href, event)}
                            >
                              <span>{name}</span>{" "}
                              <ArrowUpRight size={17} aria-hidden />
                            </NavigationLink>
                          </li>
                        );
                      })}
                    </ul>
                    <NavigationLink
                      className="action action-primary menu-project"
                      style={
                        { "--service-index": services.length } as CSSProperties
                      }
                      href="/contact/project"
                      {...previewEvents("/contact", false)}
                      aria-current={current("/contact/project")}
                      onNavigate={(event) =>
                        closeFor("/contact/project", event)
                      }
                    >
                      {t.startAProject}{" "}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </NavigationLink>
                  </nav>
                </div>
                <div className="menu-foot">
                  <TextAnchor href={"mailto:" + email}>
                    <span>{email}</span>
                    <ArrowUpRight size={16} aria-hidden />
                  </TextAnchor>
                  <div aria-hidden="true" className="menu-swatches">
                    <ColorLayers />
                  </div>
                  <TextAnchor href={linkedIn}>
                    <span>LinkedIn</span> <ArrowUpRight size={16} aria-hidden />
                  </TextAnchor>
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </header>
  );
}
