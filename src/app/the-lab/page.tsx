import { getMessages } from "@/i18n/server";
import { Team } from "@/components/editorial/team";
import { PhotoHero } from "@/components/editorial/photo-hero";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageContent } from "@/components/page-content";
import { Method } from "@/components/home";
import { CTA } from "@/components/cta";
import { Action } from "@/components/ui";
import {
  PortfolioGrid,
  PortfolioItem,
} from "@/components/editorial/portfolio-item";
import { ColorLayers } from "@/components/transitions/color-layers";
import { articleHref } from "@/data/article-route";
import { getPublication } from "@/data/publication";
import { portfolioImage } from "@/lib/portfolio-image";
import { NameStudy } from "./name-study";
import "./lab.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).theLabPage;
  return { title: t.theLab };
}

async function Origins() {
  const t = (await getMessages()).theLabPage;

  return (
    <section id="story" className="shell lab-origins">
      <h2>
        {t.inside} <span>{t.theStudio}</span> <br />
        {t.at}{" "}
        <Image
          src={portfolioImage("solutions")}
          width={280}
          height={112}
          alt=""
          unoptimized
        />{" "}
        Namex<span className="script-accent lab-lower">lab</span>
      </h2>
      <p>{t.atNamexlabDesignersDevelopersAndMarketers}</p>
    </section>
  );
}

function Diagram({ index }: { index: number }) {
  return (
    <svg
      viewBox="-110 -110 220 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      aria-hidden
    >
      {Array.from({ length: 22 }, (_, i) => {
        if (index === 0)
          return (
            <ellipse
              key={i}
              cx="31"
              rx="65"
              ry="32"
              transform={`rotate(${(i * 360) / 22})`}
            />
          );
        if (index === 1)
          return (
            <rect
              key={i}
              x="-70"
              y="-70"
              width="140"
              height="140"
              rx="18"
              transform={`rotate(${i * 4}) scale(${1 - i * 0.032})`}
            />
          );
        return (
          <ellipse
            key={i}
            rx="80"
            ry="34"
            transform={`rotate(-30) translate(0 ${i * 5 - 52.5})`}
          />
        );
      })}
    </svg>
  );
}

async function Expertise() {
  const t = (await getMessages()).theLabPage;

  const disciplines = [
    [t.strategy, t.weTalkToUsersMapTheir],
    [t.design, t.weTurnThatWorkflowIntoScreens],
    [t.engineering, t.weConnectTheProductToYour],
  ];

  return (
    <section id="expertise" className="shell lab-fields">
      <header>
        <h2>
          {t.our} <span className="script-accent">{t.expertise}</span>
        </h2>
        <p>{t.weBuildWebPlatformsToolsFor}</p>
      </header>
      <div className="lab-disciplines">
        {disciplines.map(([name, copy], i) => (
          <article key={name} className="sweep-card">
            <ColorLayers />
            <span aria-hidden>0{i + 1}</span>
            <Diagram index={i} />
            <h3>{name}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

async function Research() {
  const t = (await getMessages()).theLabPage;

  const { articles } = await getPublication();
  const featured = articles
    .filter(({ image }) => !["lab", "solutions", "careers"].includes(image))
    .slice(0, 3);
  return (
    <section id="research" className="shell lab-notes">
      <header>
        <div>
          <h2>
            {t.researchThrough}{" "}
            <span className="script-accent">{t.making}</span>
          </h2>
          <p>{t.wePrototypeTheHardestPartFirst}</p>
        </div>
        <Action href="/insights" kind="secondary">
          {t.readTheLabNotes}
        </Action>
      </header>
      <PortfolioGrid className="lab-articles">
        {featured.map((article) => (
          <PortfolioItem
            key={article.slug}
            title={t.read}
            href={articleHref(article)}
          >
            <div className="portfolio-cover">
              <div className="portfolio-media">
                <Image
                  src={portfolioImage(article.image)}
                  fill
                  unoptimized
                  alt=""
                />
              </div>
            </div>
            <span>
              {article.category} · {article.time}
            </span>
            <h3>
              {article.title}
              <ArrowUpRight aria-hidden />
            </h3>
          </PortfolioItem>
        ))}
      </PortfolioGrid>
    </section>
  );
}

async function Culture() {
  const t = (await getMessages()).theLabPage;

  return (
    <section id="culture" className="shell lab-culture">
      <div className="lab-team">
        <Image
          src={portfolioImage("careers")}
          alt={t.designersReviewingPrintedStudiesTogether}
          fill
          unoptimized
        />
      </div>
      <div>
        <h2>
          {t.workingIn} <br />
          {t.the} <span className="script-accent lab-lower">lab</span>
        </h2>
        <ul>
          <li>
            <strong>{t.questionTheBrief}</strong>{" "}
            {t.anyoneOnTheTeamCanChallenge}
          </li>
          <li>
            <strong>{t.writeItDown}</strong> {t.weExplainDecisionsInLanguageThe}
          </li>
          <li>
            <strong>{t.designForAccess}</strong>{" "}
            {t.accessibilityIsPartOfTheWork}
          </li>
        </ul>
        <Action href="/careers">{t.exploreCareers}</Action>
      </div>
    </section>
  );
}

export default async function LabPage() {
  const t = (await getMessages()).theLabPage;

  return (
    <PageContent>
      <PhotoHero title={t.theLab2} art="lab" next="story">
        <p>{t.ourStrategistsDesignersAndEngineersBuild}</p>
      </PhotoHero>
      <Origins />
      <NameStudy />
      <Expertise />
      <Method />
      <Research />
      <Team />
      <Culture />
      <CTA />
    </PageContent>
  );
}
