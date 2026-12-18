import { getLocale, getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { getPublication } from "@/data/publication";
import { articleHref, isExperiment } from "@/data/article-route";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { InsightsCatalog } from "@/components/catalogs";
import { Latest } from "@/components/home";
import { CTA } from "@/components/cta";
import { Action, FeatureSection, Section } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).insightsPage;
  return { title: t.insights };
}
export default async function InsightsPage() {
  const t = (await getMessages()).insightsPage;

  const { articles } = await getPublication();
  const experiment = articles.find(isExperiment);
  return (
    <PageContent>
      <PhotoHero title={t.insights} art="journal" next="featured">
        <p>{t.whatWeLearnWhileBuildingSoftware}</p>
      </PhotoHero>
      <Latest archive />
      <Section
        id="archive"
        title={t.articleArchive}
        className="journal-archive"
      >
        <InsightsCatalog
          key={await getLocale()}
          articles={articles.map(
            ({ slug, title, summary, category, time, image }) => ({
              slug,
              title,
              summary,
              category,
              time,
              image,
            }),
          )}
        />
      </Section>
      {experiment && (
        <FeatureSection id="experiments" title={t.labExperiments} cover="lab">
          <p>{experiment.summary}</p>
          <Action href={articleHref(experiment)} kind="text">
            {t.read} {experiment.title}
          </Action>
        </FeatureSection>
      )}
      <CTA />
    </PageContent>
  );
}
