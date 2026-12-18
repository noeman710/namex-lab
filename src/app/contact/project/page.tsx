import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { TextAnchor } from "@/components/transitions/color-layers";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Inquiry } from "@/components/forms/inquiry";
import { Action, Section } from "@/components/ui";
import { initialObjectiveFor } from "@/content/objectives";
import { email } from "@/content/studio";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).contactProjectPage;
  return { title: t.projectInquiry };
}

export default async function InquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ objective?: string | string[] }>;
}) {
  const t = (await getMessages()).contactProjectPage;

  const { objective } = await searchParams;
  const initialObjective = initialObjectiveFor(objective);
  return (
    <PageContent>
      <PhotoHero title={t.startAProject} art="solutions" next="inquiry">
        <p>{t.tellUsWhatYouHaveIn}</p>
      </PhotoHero>
      <Section id="inquiry" title={t.yourProject} className="editorial-split">
        <Inquiry initialObjective={initialObjective} />
      </Section>
      <Section id="direct" title={t.preferEmail} className="editorial-split">
        <div className="prose">
          <p>
            {t.sendAShortNoteTo}{" "}
            <TextAnchor href={"mailto:" + email}>{email}</TextAnchor>.{" "}
            {t.includeUsers}
          </p>
          <Action href={"mailto:" + email} kind="text">
            {t.emailTheStudio}
          </Action>
        </div>
      </Section>
    </PageContent>
  );
}
