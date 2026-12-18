import { getMessages, getStudio } from "@/i18n/server";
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
import { CTA } from "@/components/cta";
import { Section } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).solutionsPage;
  return { title: t.solutions };
}

export default async function SolutionsPage() {
  const t = (await getMessages()).solutionsPage;

  const { serviceCards, featuredServices } = await getPublication();
  const { questions } = await getStudio();
  return (
    <PageContent>
      <PhotoHero title={t.solutions} art="solutions" next="core">
        <p>{t.exploreWhatWeBuildFromSubscription}</p>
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
        title={t.waysToEngage}
        className="editorial-split"
      >
        <Accordion
          items={[
            [t.discoveryAndPrototype, t.aFocusedEngagementToUnderstandThe],
            [t.productBuild, t.anAgreedReleaseScopeWithDesign],
            [t.improveALiveSystem, t.anAuditAndTargetedDeliveryAround],
          ]}
        />
      </Section>
      <Section id="faq" title={t.frequentlyAsked} className="editorial-split">
        <Accordion items={questions} />
      </Section>
      <CTA />
    </PageContent>
  );
}
