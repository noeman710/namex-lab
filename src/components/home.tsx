import { getMessages, getStudio } from "@/i18n/server";
import type { CSSProperties } from "react";
import { portfolioImage } from "@/lib/portfolio-image";
import { ColorLayers } from "@/components/transitions/color-layers";
import Link from "@/components/transitions/transition-link";
import { PortfolioGrid, PortfolioItem } from "./editorial/portfolio-item";
import Image from "next/image";
import { Action } from "./ui";
import { Campanile } from "./editorial/campanile";
import { ArrowUpRight } from "lucide-react";
import { getPublication } from "@/data/publication";
import type { ServiceCard } from "@/data/contracts";
import { articleHref } from "@/data/article-route";
import { ServiceScore } from "./editorial/service-score";
import { MethodPanels } from "./editorial/method-panels";
import "./editorial/project-showcase.css";

export async function PortfolioWork() {
  const t = (await getMessages()).home;

  const { projects } = await getPublication();
  return (
    <section id="selected-work" className="portfolio-work shell">
      <h2>
        {t.selected} <span className="script-accent">{t.work}</span>
      </h2>
      <PortfolioGrid>
        {projects.map((project) => (
          <PortfolioItem
            key={project.slug}
            href={`/work/${project.slug}`}
            title={project.title}
          >
            <div className="portfolio-cover">
              <div className="portfolio-media">
                <Image
                  unoptimized
                  src={portfolioImage(project.image)}
                  alt=""
                  fill
                />
              </div>
            </div>
            <h3 className="sweep-title">
              <ColorLayers />
              <span>{project.title}</span>
            </h3>
            <p className="meta-group">
              <span>{project.industry}</span>
              <span>{project.format}</span>
            </p>
          </PortfolioItem>
        ))}
        <Link className="portfolio-all" href="/work">
          <ColorLayers />
          {t.seeAllWork}
        </Link>
      </PortfolioGrid>
    </section>
  );
}

export async function PrimarySolutions({
  services,
}: {
  services: ServiceCard[];
}) {
  const t = (await getMessages()).home;

  return (
    <section id="core" className="solution-band" aria-label={t.coreSolutions}>
      <ServiceScore services={services} />
    </section>
  );
}

export async function SelectedWork({ exclude }: { exclude?: string } = {}) {
  const t = (await getMessages()).home;

  const { projects } = await getPublication();
  const featured = projects
    .filter((project) => project.slug !== exclude)
    .slice(0, 5);
  if (!featured.length) return null;
  return (
    <section
      id={exclude ? "related" : "work"}
      className="section shell project-showcase"
    >
      <header>
        <h2 className="section-title">
          {exclude ? t.more : t.selected}{" "}
          <span className="script-accent">{t.work}</span>
        </h2>
        <Action href="/work" kind="secondary">
          {t.viewAllWork}
        </Action>
      </header>
      <div
        role="group"
        aria-label={t.selectedProjectGallery}
        style={{ "--projects": featured.length } as CSSProperties}
      >
        <PortfolioGrid className="project-strip">
          {featured.map(({ slug, title, format, industry, image }, i) => (
            <PortfolioItem key={slug} href={`/work/${slug}`} title={title}>
              <div className="portfolio-media">
                <Image src={portfolioImage(image)} alt="" fill unoptimized />
              </div>
              <span className="project-ordinal" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="project-spine" aria-hidden="true">
                {title}
              </span>
              <div className="project-detail">
                <div>
                  <h3>{title}</h3>
                  <p>
                    {industry} <span aria-hidden="true">/</span> {format}
                  </p>
                </div>
                <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
              </div>
            </PortfolioItem>
          ))}
        </PortfolioGrid>
      </div>
    </section>
  );
}

export async function Method() {
  const { method } = await getStudio();
  return (
    <section id="method" className="method-scroll">
      <MethodPanels items={method} />
    </section>
  );
}

export async function Latest({ archive = false }: { archive?: boolean }) {
  const t = (await getMessages()).home;

  const { articles } = await getPublication();
  return (
    <section
      id={archive ? "featured" : "latest"}
      className="campanile-section"
      style={{ "--steps": Math.min(6, articles.length) - 1 } as CSSProperties}
      data-section-name={archive ? t.featuredInsights : t.latestInsights}
      aria-label={t.recommendedArticles}
    >
      <Campanile
        stories={articles.slice(0, 6).map((article) => ({
          summary: article.summary,
          time: article.time,
          href: articleHref(article),
          title: article.title,
          image: article.image,
        }))}
      />
    </section>
  );
}
