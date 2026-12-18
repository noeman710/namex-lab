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
        <Action href={`/careers/${job.slug}/apply`}>Apply now</Action>
      </PhotoHero>
      <Section
        id="responsibilities"
        title="Responsibilities"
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
        title="Qualifications"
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
        title="Employment conditions"
        className="editorial-split"
      >
        <p className="lead">
          This is a {job.contract.toLowerCase()} role in{" "}
          {job.location} with a {job.mode.toLowerCase()} working arrangement.
        </p>
      </Section>
    </PageContent>
  );
}
