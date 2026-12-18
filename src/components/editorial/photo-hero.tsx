import { getMessages } from "@/i18n/server";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { portfolioImage } from "@/lib/portfolio-image";
import { PortfolioGrid } from "./portfolio-item";
import { ColorLayers } from "../transitions/color-layers";
import "./photo-hero.css";

type Props = {
  id?: string;
  title: string;
  art: string;
  next: string;
  children: ReactNode;
};

export async function PhotoHero({
  id = "intro",
  title,
  art,
  next,
  children,
}: Props) {
  const t = (await getMessages()).photoHero;

  const last = title.lastIndexOf(" ") + 1;
  const accent = title.slice(last);
  const script = last > 0 && !/[A-Z].*[A-Z]|\d/.test(accent);
  const size =
    title.length <= 9 ? "short" : title.length <= 15 ? "medium" : "long";
  return (
    <section id={id} className="shell photo-hero" data-size={size}>
      <PortfolioGrid className="hero-photo">
        <div className="portfolio-media">
          <Image
            src={portfolioImage(art)}
            alt=""
            fill
            unoptimized
            loading="eager"
          />
        </div>
      </PortfolioGrid>
      <h1 data-title tabIndex={-1}>
        {script ? (
          <>
            {title.slice(0, last)}
            <span
              className="script-accent"
              data-lowercase={accent === "lab" || undefined}
            >
              {accent}
            </span>
          </>
        ) : (
          title
        )}
      </h1>
      <div className="photo-hero-copy">{children}</div>
      <a
        className="photo-hero-next"
        href={`#${next}`}
        aria-label={t.nextSection}
      >
        <ColorLayers />
        <ArrowDown aria-hidden />
      </a>
    </section>
  );
}
