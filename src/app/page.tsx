import { getMessages, getStudio } from "@/i18n/server";
import { Team } from "@/components/editorial/team";
import { SupportingServices } from "@/components/editorial/supporting-services";
import { StudioPreview } from "@/components/editorial/studio-preview";
import { Objectives } from "@/components/editorial/objectives";
import { HomeScroll } from "@/components/home-scroll";
import { PageContent } from "@/components/page-content";
import {
  PrimarySolutions,
  PortfolioWork,
  Method,
  Latest,
} from "@/components/home";
import { Accordion } from "@/components/accordion";
import { WorkingWithUs } from "@/components/editorial/working-with-us";
import { PortfolioTitle } from "@/components/editorial/portfolio-title";
import { Partners } from "@/components/editorial/partners";
import { CTA } from "@/components/cta";
import { Section } from "@/components/ui";
import { getPublication } from "@/data/publication";
import { CareersPreview } from "@/components/editorial/careers-preview";

export default async function Home() {
  const t = (await getMessages()).page;

  const { jobs, projects, featuredServices } = await getPublication();
  const { questions } = await getStudio();
  return (
    <PageContent className="portfolio">
      <HomeScroll />
      <PortfolioTitle covers={projects.map(({ image }) => image)} />
      <Partners />
      <PortfolioWork />
      <StudioPreview />
      <Objectives />
      <SupportingServices services={featuredServices} />
      <PrimarySolutions services={featuredServices} />
      <Method />
      <WorkingWithUs />
      <Team />
      <Latest />
      <CareersPreview jobs={jobs} />
      <Section id="faq" title={t.frequentlyAsked} className="editorial-split">
        <Accordion items={questions} />
      </Section>
      <CTA title={t.letsTalk} />
    </PageContent>
  );
}
