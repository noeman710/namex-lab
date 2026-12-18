import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Action } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).careersSuccessPage;
  return { title: t.applicationConfirmation };
}

export default async function ApplicationSuccess() {
  const t = (await getMessages()).careersSuccessPage;

  return (
    <PageContent>
      <PhotoHero
        id="confirmation"
        title={t.applicationReceived}
        art="careers"
        next="footer"
      >
        <p>{t.thankYouForApplyingToNamexlab}</p>
        <Action href="/careers" kind="secondary">
          {t.returnToCareers}
        </Action>
      </PhotoHero>
    </PageContent>
  );
}
