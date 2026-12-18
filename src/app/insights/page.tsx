import { PhotoHero } from "@/components/editorial/photo-hero";
import { getPublication } from "@/data/publication";
import { articleHref, isExperiment } from "@/data/article-route";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { InsightsCatalog } from "@/components/catalogs";
import { Latest } from "@/components/home";
import { Action, FeatureSection, CTA, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Insights" };
export default async function InsightsPage() {
  const { articles } = await getPublication();
  const experiment = articles.find(isExperiment);
  return (
    <PageContent>
      <PhotoHero title="Insights" art="journal" next="featured">
        <p>What we learn while building software.</p>
      </PhotoHero>
      <Latest archive />
      <Section id="archive" title="Article archive" className="journal-archive">
        <InsightsCatalog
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
        <FeatureSection id="experiments" title="Lab experiments" cover="lab">
          <p>{experiment.summary}</p>
          <Action href={articleHref(experiment)} kind="text">
            Read {experiment.title}
          </Action>
        </FeatureSection>
      )}
      <CTA />
    </PageContent>
  );
}
