import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Application } from "@/components/forms/application";
import { Section } from "@/components/ui";
import { getPublication, staticSlugs } from "@/data/publication";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => staticSlugs("jobs");
export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).careersDetailApplyPage;
  return { title: t.jobApplication };
}

export default async function ApplyPage({ params }: Props) {
  const t = (await getMessages()).careersDetailApplyPage;

  const { slug } = await params;
  const { jobs } = await getPublication();
  const job = jobs.find((item) => item.slug === slug);
  if (!job) notFound();
  return (
    <PageContent>
      <PhotoHero
        title={t.applyFor + " " + job.title}
        art="careers"
        next="application"
      >
        <p>
          {job.department} · {job.location} · {job.mode}
        </p>
      </PhotoHero>
      <Section
        id="application"
        title={t.yourApplication}
        className="editorial-split"
      >
        <Application
          jobSlug={slug}
          question={job.question}
        />
      </Section>
    </PageContent>
  );
}
