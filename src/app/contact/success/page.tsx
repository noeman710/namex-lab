import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Action } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).contactSuccessPage;
  return { title: t.inquiryConfirmation };
}

export default async function InquirySuccess() {
  const t = (await getMessages()).contactSuccessPage;

  return (
    <PageContent>
      <PhotoHero
        id="confirmation"
        title={t.inquiryReceived}
        art="careers"
        next="footer"
      >
        <p>{t.thankYouForTellingUsAbout}</p>
        <Action href="/contact/project" kind="secondary">
          {t.startAnotherInquiry}
        </Action>
      </PhotoHero>
    </PageContent>
  );
}
