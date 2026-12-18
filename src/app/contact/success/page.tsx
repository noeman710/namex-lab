import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Action } from "@/components/ui";

export const metadata: Metadata = { title: "Inquiry confirmation" };

export default function InquirySuccess() {
  return (
    <PageContent>
      <PhotoHero
        id="confirmation"
        title="Inquiry received"
        art="careers"
        next="footer"
      >
        <p>
          Thank you for telling us about your project. Our team will review your
          inquiry.
        </p>
        <Action href="/contact/project" kind="secondary">
          Start another inquiry
        </Action>
      </PhotoHero>
    </PageContent>
  );
}
