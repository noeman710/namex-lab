import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Application } from "@/components/forms/application";
import { Section } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).careersOpenApplicationPage;
  return { title: t.spontaneousApplication };
}

export default async function OpenApplication() {
  const t = (await getMessages()).careersOpenApplicationPage;

  return (
    <PageContent>
      <PhotoHero
        title={t.spontaneousApplication}
        art="careers"
        next="application"
      >
        <p>{t.tellUsWhatYoudLikeTo}</p>
      </PhotoHero>
      <Section
        id="application"
        title={t.yourApplication}
        className="editorial-split"
      >
        <Application
          question={t.question}
        />
      </Section>
    </PageContent>
  );
}
