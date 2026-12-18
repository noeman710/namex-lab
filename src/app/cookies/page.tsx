import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Cookies and settings" };
export default function CookiesPage() {
  return (
    <PageContent>
      <PhotoHero title="Cookies and settings" art="ledger" next="storage">
        <p>How this site remembers your viewing preferences.</p>
      </PhotoHero>
      <Section id="storage" title="Browser storage" className="editorial-split">
        <p className="lead">
          This site sets no analytics or advertising cookies. Session storage
          remembers the opening animation and your position in the project index
          until you close this tab. When you dismiss the storage notice, we save
          that choice in local storage. We also remember your sound setting on
          this device until you clear this site’s data.
        </p>
      </Section>
    </PageContent>
  );
}
