import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Application } from "@/components/forms/application";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Spontaneous application" };

export default function OpenApplication() {
  return (
    <PageContent>
      <PhotoHero
        title="Spontaneous application"
        art="careers"
        next="application"
      >
        <p>
          Tell us what you’d like to work on and what you’d bring to the team.
        </p>
      </PhotoHero>
      <Section
        id="application"
        title="Your application"
        className="editorial-split"
      >
        <Application
          configured={Boolean(process.env.NAMEXLAB_APPLICATION_URL)}
          question="What sort of work would you like to do in the Lab?"
        />
      </Section>
    </PageContent>
  );
}
