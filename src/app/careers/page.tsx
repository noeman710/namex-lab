import { CultureBoard } from "./culture-board";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { getPublication } from "@/data/publication";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { ProcessScore } from "@/components/editorial/process-score";
import { JobsCatalog } from "@/components/catalogs";
import { Accordion } from "@/components/accordion";
import { Action, FeatureSection, Section } from "@/components/ui";
import { hiring } from "@/content/studio";

export const metadata: Metadata = { title: "Careers" };

export default async function CareersPage() {
  const { jobs } = await getPublication();
  return (
    <PageContent>
      <PhotoHero title="Careers" art="careers" next="culture">
        <p>
          Build products with people who write clearly, challenge assumptions
          and care about how software behaves after launch.
        </p>
      </PhotoHero>
      <CultureBoard />
      <Section id="roles" title="Open roles" className="careers-register">
        <JobsCatalog
          jobs={jobs.map(({ slug, title, department, mode, contract }) => ({
            slug,
            title,
            department,
            mode,
            contract,
          }))}
        />
      </Section>
      <Section id="process" title="Hiring process" className="method-spread">
        <ProcessScore items={hiring} label="Hiring steps" />
      </Section>
      <Section id="faq" title="Career questions" className="editorial-split">
        <Accordion
          items={[
            [
              "What should I include in my application?",
              "Attach your CV and answer the question about your work. You can also include a link to your portfolio.",
            ],
            [
              "What should a portfolio cover?",
              "Choose a project and explain the problem, your contribution, a decision you changed and what happened after delivery.",
            ],
            [
              "Can I apply without choosing a role?",
              "Yes. Use the spontaneous application below to tell us how you’d like to contribute.",
            ],
          ]}
        />
      </Section>
      <FeatureSection
        id="spontaneous"
        title="Spontaneous application"
        cover="lab"
      >
        <p>
          Have a different role in mind? Pick one project, describe what you
          contributed and tell us what you’d like to work on next.
        </p>
        <Action href="/careers/open-application" kind="text">
          Start an application
        </Action>
      </FeatureSection>
    </PageContent>
  );
}
