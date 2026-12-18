import { getMessages } from "@/i18n/server";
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

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).contactPage;
  return { title: t.contact };
}
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ objective?: string | string[] }>;
}) {
  const t = (await getMessages()).contactPage;

  const { objective } = await searchParams;
  const initialObjective = initialObjectiveFor(objective);
  const inquiryTypes = [
    t.generalInquiry,
    t.businessPartnership,
    t.existingClientInquiry,
    t.careerQuestion,
  ];
  return (
    <PageContent>
      <PhotoHero title={t.letsTalk} art="careers" next="inquiry">
        <p>{t.startWithTheThingYouWant}</p>
        <Action href="/contact/project">{t.openProjectInquiry}</Action>
      </PhotoHero>
      <Section
        accent
        id="inquiry"
        title={t.startAProject}
        className="editorial-split"
      >
        <Inquiry initialObjective={initialObjective} />
      </Section>
      <Section
        id="direct"
        title={t.contactTheStudio}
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
              {t.exploreCareers}
              <ArrowUpRight size={20} aria-hidden="true" />
            </NavigationLink>
          </div>
        </div>
      </Section>
    </PageContent>
  );
}
