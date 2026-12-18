import { PhotoHero } from "@/components/editorial/photo-hero";
import { TextAnchor } from "@/components/transitions/color-layers";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { NavigationLink } from "@/components/transitions/transition-link";
import { ArrowUpRight } from "lucide-react";
import { Inquiry } from "@/components/forms/inquiry";
import { Action, Section } from "@/components/ui";
import { initialObjectiveFor } from "@/content/objectives";
import { email } from "@/content/studio";

export const metadata: Metadata = { title: "Contact" };
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ objective?: string | string[] }>;
}) {
  const { objective } = await searchParams;
  const initialObjective = initialObjectiveFor(objective);
  const inquiryTypes = [
    "General inquiry",
    "Business partnership",
    "Existing client inquiry",
    "Career question",
  ];
  return (
    <PageContent>
      <PhotoHero title="Let’s talk" art="careers" next="inquiry">
        <p>
          Start with the thing you want to build or the problem you want to
          solve.
        </p>
        <Action href="/contact/project">Open project inquiry</Action>
      </PhotoHero>
      <Section id="inquiry" title="Start a project" className="editorial-split">
        <Inquiry
          configured={Boolean(process.env.NAMEXLAB_INQUIRY_URL)}
          initialObjective={initialObjective}
        />
      </Section>
      <Section
        id="direct"
        title="Contact the studio"
        className="editorial-split"
      >
        <div>
          <p className="lead">
            <TextAnchor href={"mailto:" + email}>{email}</TextAnchor>
          </p>
          <div className="index-list">
            {inquiryTypes.map((item) => (
              <TextAnchor
                key={item}
                href={
                  "mailto:" + email + "?subject=" + encodeURIComponent(item)
                }
              >
                {item}
                <ArrowUpRight size={20} aria-hidden="true" />
              </TextAnchor>
            ))}
            <NavigationLink href="/careers">
              Explore careers
              <ArrowUpRight size={20} aria-hidden="true" />
            </NavigationLink>
          </div>
        </div>
      </Section>
    </PageContent>
  );
}
