import { PhotoHero } from "@/components/editorial/photo-hero";
import { TextAnchor } from "@/components/transitions/color-layers";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { Inquiry } from "@/components/forms/inquiry";
import { Action, Section } from "@/components/ui";
import { initialObjectiveFor } from "@/content/objectives";
import { email } from "@/content/studio";

export const metadata: Metadata = { title: "Project inquiry" };

export default async function InquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ objective?: string | string[] }>;
}) {
  const { objective } = await searchParams;
  const initialObjective = initialObjectiveFor(objective);
  return (
    <PageContent>
      <PhotoHero title="Start a project" art="solutions" next="inquiry">
        <p>
          Tell us what you have in mind. You can leave budget and timing open.
        </p>
      </PhotoHero>
      <Section id="inquiry" title="Your project" className="editorial-split">
        <Inquiry
          configured={Boolean(process.env.NAMEXLAB_INQUIRY_URL)}
          initialObjective={initialObjective}
        />
      </Section>
      <Section id="direct" title="Prefer email?" className="editorial-split">
        <div className="prose">
          <p>
            Send a short note to{" "}
            <TextAnchor href={"mailto:" + email}>{email}</TextAnchor>. Include
            who will use the product and the first problem you’d like to solve.
          </p>
          <Action href={"mailto:" + email} kind="text">
            Email the studio
          </Action>
        </div>
      </Section>
    </PageContent>
  );
}
