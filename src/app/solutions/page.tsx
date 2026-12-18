import { PhotoHero } from "@/components/editorial/photo-hero";
import { UseCases } from "@/components/editorial/use-cases";
import { getPublication } from "@/data/publication";
import { Objectives } from "@/components/editorial/objectives";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Accordion } from "@/components/accordion";
import { Method, SelectedWork } from "@/components/home";
import { SolutionRing } from "@/components/editorial/solution-ring";
import { ServiceRegister } from "@/components/editorial/service-register";
import { CTA, Section } from "@/components/ui";
import { questions } from "@/content/studio";

export const metadata: Metadata = { title: "Solutions" };

export default async function SolutionsPage() {
  const { serviceCards, featuredServices } = await getPublication();
  return (
    <PageContent>
      <PhotoHero title="Solutions" art="solutions" next="core">
        <p>
          Explore what we build, from subscription products to software that
          runs your operations.
        </p>
      </PhotoHero>
      <div id="core">
        <SolutionRing services={featuredServices} />
      </div>
      <ServiceRegister services={serviceCards} />
      <Objectives />
      <UseCases />
      <SelectedWork />
      <Method />
      <Section
        id="engagements"
        title="Ways to engage"
        className="editorial-split"
      >
        <Accordion
          items={[
            [
              "Discovery and prototype",
              "A focused engagement to understand the problem, test a proposed workflow and estimate a first release.",
            ],
            [
              "Product build",
              "An agreed release scope with design reviews, working increments, testing and launch preparation.",
            ],
            [
              "Improve a live system",
              "An audit and targeted delivery around one workflow, integration or product constraint.",
            ],
          ]}
        />
      </Section>
      <Section id="faq" title="Frequently asked" className="editorial-split">
        <Accordion items={questions} />
      </Section>
      <CTA />
    </PageContent>
  );
}
