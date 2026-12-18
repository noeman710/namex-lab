import { getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { getPublication, staticSlugs } from "@/data/publication";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Action, Section } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => staticSlugs("jobs");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { jobs } = await getPublication();
  const job = jobs.find((item) => item.slug === slug);
  return { title: job?.title, description: job?.summary };
}

export default async function JobPage({ params }: Props) {
  const t = (await getMessages()).careersDetailPage;

  const { slug } = await params;
  const { jobs } = await getPublication();
  const job = jobs.find((item) => item.slug === slug);
  if (!job) notFound();
  return (
    <PageContent>
      <PhotoHero title={job.title} art="careers" next="responsibilities">
        <p>{job.summary}</p>
        <p className="meta meta-group">
          <span>{job.department}</span>
          <span>{job.location}</span>
          <span>{job.mode}</span>
          <span>{job.contract}</span>
        </p>
        <Action href={`/careers/${job.slug}/apply`}>{t.applyNow}</Action>
      </PhotoHero>
      <Section
        id="responsibilities"
        title={t.responsibilities}
        className="editorial-split"
      >
        <ul className="plain-list">
          {job.duties.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <Section
        id="qualifications"
        title={t.qualifications}
        className="editorial-split"
      >
        <ul className="plain-list">
          {job.qualifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <Section
        id="conditions"
        title={t.employmentConditions}
        className="editorial-split"
      >
        <p className="lead">
          {job.contract} · {job.location} · {job.mode}
        </p>
      </Section>
    </PageContent>
  );
}
