import { getLocale, getMessages, getStudio } from "@/i18n/server";
import { CultureBoard } from "./culture-board";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { getPublication } from "@/data/publication";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { ProcessScore } from "@/components/editorial/process-score";
import { JobsCatalog } from "@/components/catalogs";
import { Accordion } from "@/components/accordion";
import { Action, FeatureSection, Section } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).careersPage;
  return { title: t.careers };
}

export default async function CareersPage() {
  const t = (await getMessages()).careersPage;

  const { jobs } = await getPublication();
  const { hiring } = await getStudio();
  return (
    <PageContent>
      <PhotoHero title={t.careers} art="careers" next="culture">
        <p>{t.buildProductsWithPeopleWhoWrite}</p>
      </PhotoHero>
      <CultureBoard />
      <Section id="roles" title={t.openRoles} className="careers-register">
        <JobsCatalog
          key={await getLocale()}
          jobs={jobs.map(({ slug, title, department, mode, contract }) => ({
            slug,
            title,
            department,
            mode,
            contract,
          }))}
        />
      </Section>
      <Section id="process" title={t.hiringProcess} className="method-spread">
        <ProcessScore items={hiring} label={t.hiringSteps} />
      </Section>
      <Section id="faq" title={t.careerQuestions} className="editorial-split">
        <Accordion
          items={[
            [t.whatShouldIIncludeInMy, t.attachYourCVAndAnswerThe],
            [t.whatShouldAPortfolioCover, t.chooseAProjectAndExplainThe],
            [
              t.canIApplyWithoutChoosingA,
              t.yesUseTheSpontaneousApplicationBelow,
            ],
          ]}
        />
      </Section>
      <FeatureSection
        id="spontaneous"
        title={t.spontaneousApplication}
        cover="lab"
      >
        <p>{t.haveADifferentRoleInMind}</p>
        <Action href="/careers/open-application" kind="text">
          {t.startAnApplication}
        </Action>
      </FeatureSection>
    </PageContent>
  );
}
