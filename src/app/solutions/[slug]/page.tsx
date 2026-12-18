import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { getPublication, staticSlugs } from "@/data/publication";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContent } from "@/components/page-content";
import { Accordion } from "@/components/accordion";
import { Method } from "@/components/home";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "@/components/transitions/transition-link";
import { ColorLayers } from "@/components/transitions/color-layers";
import { portfolioImage, serviceArt } from "@/lib/portfolio-image";
import { Thread, Mark, Handoff } from "./service-art";
import "./service.css";
import { CTA } from "@/components/cta";
import { Action } from "@/components/ui";
import { objectives } from "@/content/objectives";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => staticSlugs("services");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await getPublication();
  const service = services.find((item) => item.slug === slug);
  return { title: service?.name, description: service?.summary };
}

export default async function ServicePage({ params }: Props) {
  const t = (await getMessages()).solutionsDetailPage;

  const { slug } = await params;
  const { services, projects, serviceNames } = await getPublication();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const project = projects.find((item) => item.slug === service.project);
  const objective = objectives.find(
    (item) => item.href === "/solutions/" + service.slug,
  )?.label;
  const contact = objective
    ? "/contact?objective=" + encodeURIComponent(objective)
    : "/contact";
  return (
    <PageContent>
      <PhotoHero
        title={service.name}
        art={serviceArt(service.slug)}
        next="challenge"
      >
        <p>{service.positioning}</p>
        <Action href={contact}>{t.discussAProject}</Action>
      </PhotoHero>
      <section id="challenge" className="shell service-brief">
        <Thread />
        <h2>{t.theChallenge}</h2>
        <p>{service.challenge}</p>
      </section>
      <section id="capabilities" className="shell service-block">
        <h2 className="section-title">
          {t.whatWeCan} <span className="script-accent">{t.build}</span>
        </h2>
        <ul className="capability-grid">
          {service.capabilities.map((item, index) => (
            <li key={item}>
              <span aria-hidden="true">
                ({String(index + 1).padStart(2, "0")})
              </span>
              <Mark index={index} />
              <h3>{item}</h3>
            </li>
          ))}
        </ul>
      </section>
      <section id="use-cases" className="shell service-block service-cases">
        <h2 className="section-title">
          {t.practical} <span className="script-accent">{t.useCases}</span>
        </h2>
        <ul>
          {service.cases.map((item, index) => (
            <li key={item} className="sweep-card">
              <ColorLayers />
              <span aria-hidden="true">
                ({String(index + 1).padStart(2, "0")})
              </span>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </section>
      {project && (
        <section id="related" className="shell service-block service-study">
          <h2 className="section-title">
            {t.related} <span className="script-accent">{t.work}</span>
          </h2>
          <Link href={"/work/" + project.slug}>
            <div className="service-cover">
              <Image
                src={portfolioImage(project.image)}
                alt=""
                fill
                unoptimized
              />
            </div>
            <div className="service-caption">
              <p className="meta meta-group">
                <span>{project.industry}</span>
                <span>{serviceNames.get(project.service)}</span>
              </p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <span className="service-open sweep-title">
                <ColorLayers />
                {t.viewProject} <ArrowUpRight aria-hidden size={20} />
              </span>
            </div>
          </Link>
        </section>
      )}
      <Method />
      <section id="deliverables" className="shell service-delivery">
        <div>
          <h2 className="section-title">
            {t.whatYou} <span className="script-accent">{t.receive}</span>
          </h2>
          <p>{service.deliverables}</p>
        </div>
        <Handoff />
      </section>
      <section id="planning" className="shell service-block service-planning">
        <h2 className="section-title">
          {t.planningThe} <span className="script-accent">{t.build}</span>
        </h2>
        <Accordion
          items={[
            [t.budgetAndScope, service.budget],
            [t.technicalConsiderations, service.technical],
            [t.whatCanWeStartWith, service.faq],
          ]}
        />
      </section>
      <CTA href={contact} />
    </PageContent>
  );
}
