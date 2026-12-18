import { getMessages } from "@/i18n/server";
import { getPublication, staticSlugs } from "@/data/publication";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ColorLayers } from "@/components/transitions/color-layers";
import { CTA } from "@/components/cta";

import { SelectedWork } from "@/components/home";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { NavigationLink } from "@/components/transitions/transition-link";
import { FeatureDeck } from "./feature-deck";
import "./case.css";
import { PageContent } from "@/components/page-content";
import { ProjectClose } from "@/components/work/project-close";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => staticSlugs("projects");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await getPublication();
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title, description: project?.summary };
}

export default async function CaseStudy({ params }: Props) {
  const t = (await getMessages()).workDetailPage;

  const { slug } = await params;
  const { projects, services } = await getPublication();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const service = services.find((item) => item.slug === project.service);
  const split = project.headline.lastIndexOf(" ") + 1;
  return (
    <>
      <ProjectClose />
      <PageContent className="project-story">
        <PhotoHero title={project.title} art={project.image} next="design">
          <p>{project.summary}</p>
          <a
            className="action"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ColorLayers />
            {t.visitWebsite} <span className="sr-only">{t.opensInANewTab}</span>
            <ArrowUpRight aria-hidden size={16} />
          </a>
        </PhotoHero>
        <section id="design" className="shell story-intro">
          <h2 className="section-title" tabIndex={-1}>
            {project.headline.slice(0, split)}
            <span className="script-accent">
              {project.headline.slice(split)}
            </span>
          </h2>
          <p>{project.overview}</p>
          <dl>
            <div>
              <dt>{t.industry}</dt>
              <dd>{project.industry}</dd>
            </div>
            <div>
              <dt>{t.product}</dt>
              <dd>{project.format}</dd>
            </div>
            {service && (
              <div>
                <dt>{t.solution}</dt>
                <dd>
                  <NavigationLink href={"/solutions/" + service.slug}>
                    {service.name} <ArrowUpRight aria-hidden size={20} />
                  </NavigationLink>
                </dd>
              </div>
            )}
          </dl>
        </section>
        <FeatureDeck
          key={slug}
          title={project.title}
          features={project.features}
        />
        <SelectedWork exclude={slug} />
        <CTA href="/contact/project" />
      </PageContent>
    </>
  );
}
