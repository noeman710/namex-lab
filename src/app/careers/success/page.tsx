import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Action } from "@/components/ui";

export const metadata: Metadata = { title: "Application confirmation" };

export default function ApplicationSuccess() {
  return (
    <PageContent>
      <PhotoHero
        id="confirmation"
        title="Application received"
        art="careers"
        next="footer"
      >
        <p>
          Thank you for applying to Namexlab. Our team will review your
          application.
        </p>
        <Action href="/careers" kind="secondary">
          Return to Careers
        </Action>
      </PhotoHero>
    </PageContent>
  );
}
