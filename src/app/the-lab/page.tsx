import { Team } from "@/components/editorial/team";
import { PhotoHero } from "@/components/editorial/photo-hero";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageContent } from "@/components/page-content";
import { Method } from "@/components/home";
import { Action, CTA } from "@/components/ui";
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

export const metadata: Metadata = { title: "The Lab" };

function Origins() {
  return (
    <section id="story" className="shell lab-origins">
      <h2>
        Inside <span>The Studio</span> <br />
        At{" "}
        <Image
          src={portfolioImage("solutions")}
          width={280}
          height={112}
          alt=""
          unoptimized
        />{" "}
        Namex<span className="script-accent lab-lower">lab</span>
      </h2>
      <p>
        At Namexlab, designers, developers and marketers work together from the
        first sketch to launch. The same team builds the product, tests it with
        users and helps it reach its audience.
      </p>
    </section>
  );
}

const disciplines = [
  [
    "Strategy",
    "We talk to users, map their workflow and decide which problem to solve first.",
  ],
  [
    "Design",
    "We turn that workflow into screens people can try before we write the code.",
  ],
  [
    "Engineering",
    "We connect the product to your systems and test what happens when things go wrong.",
  ],
];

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

function Expertise() {
  return (
    <section id="expertise" className="shell lab-fields">
      <header>
        <h2>
          Our <span className="script-accent">Expertise</span>
        </h2>
        <p>
          We build web platforms, tools for day-to-day operations and Web3
          products.
        </p>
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
  const { articles } = await getPublication();
  const featured = articles
    .filter(({ image }) => !["lab", "solutions", "careers"].includes(image))
    .slice(0, 3);
  return (
    <section id="research" className="shell lab-notes">
      <header>
        <div>
          <h2>
            Research Through <span className="script-accent">Making</span>
          </h2>
          <p>
            We prototype the hardest part first, share it with the people who’ll
            use it and write down what changed our minds.
          </p>
        </div>
        <Action href="/insights" kind="secondary">
          Read the Lab notes
        </Action>
      </header>
      <PortfolioGrid className="lab-articles">
        {featured.map((article) => (
          <PortfolioItem
            key={article.slug}
            title="Read"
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

function Culture() {
  return (
    <section id="culture" className="shell lab-culture">
      <div className="lab-team">
        <Image
          src={portfolioImage("careers")}
          alt="Designers reviewing printed studies together"
          fill
          unoptimized
        />
      </div>
      <div>
        <h2>
          Working In <br />
          The <span className="script-accent lab-lower">lab</span>
        </h2>
        <ul>
          <li>
            <strong>Question the brief.</strong> Anyone on the team can
            challenge an assumption or point out a tradeoff.
          </li>
          <li>
            <strong>Write it down.</strong> We explain decisions in language the
            people affected by them can understand.
          </li>
          <li>
            <strong>Design for access.</strong> Accessibility is part of the
            work from the first prototype.
          </li>
        </ul>
        <Action href="/careers">Explore careers</Action>
      </div>
    </section>
  );
}

export default function LabPage() {
  return (
    <PageContent>
      <PhotoHero title="The lab" art="lab" next="story">
        <p>
          Our strategists, designers and engineers build digital products
          together.
        </p>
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
