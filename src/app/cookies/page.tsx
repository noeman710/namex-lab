import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Section } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).cookiesPage;
  return { title: t.cookiesAndSettings };
}
export default async function CookiesPage() {
  const t = (await getMessages()).cookiesPage;

  return (
    <PageContent>
      <PhotoHero title={t.cookiesAndSettings} art="ledger" next="storage">
        <p>{t.howThisSiteRemembersYourViewing}</p>
      </PhotoHero>
      <Section
        id="storage"
        title={t.browserStorage}
        className="editorial-split"
      >
        <p className="lead">{t.thisSiteSetsNoAnalyticsOr}</p>
      </Section>
    </PageContent>
  );
}
