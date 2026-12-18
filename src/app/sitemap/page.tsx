import { PhotoHero } from "@/components/editorial/photo-hero";
import { portfolioImage } from "@/lib/portfolio-image";
import { getPublication } from "@/data/publication";
import { articleHref } from "@/data/article-route";
import type { Metadata } from "next";
import { SiteDirectory } from "./site-directory";
import { PageContent } from "@/components/page-content";
import { policies } from "@/content/studio";

export const metadata: Metadata = { title: "Site map" };

export default async function SiteMapPage() {
  const { articles, jobs, projects, services } = await getPublication();
  const groups = [
    {
      title: "Studio",
      links: [
        { href: "/", label: "Home" },
        { href: "/the-lab", label: "The Lab" },
        { href: "/contact", label: "Contact" },
        { href: "/contact/project", label: "Start a project" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { href: "/solutions", label: "All solutions" },
        ...services.map(({ slug, name }) => ({
          href: "/solutions/" + slug,
          label: name,
        })),
      ],
    },
    {
      title: "Work",
      links: [
        { href: "/work", label: "All projects" },
        ...projects.map(({ slug, title, image }) => ({
          href: "/work/" + slug,
          image: portfolioImage(image),
          label: title,
        })),
      ],
    },
    {
      title: "Insights",
      links: [
        { href: "/insights", label: "All insights" },
        ...articles.map((article) => ({
          href: articleHref(article),
          label: article.title,
        })),
      ],
    },
    {
      title: "Careers",
      links: [
        { href: "/careers", label: "Careers overview" },
        ...jobs.flatMap(({ slug, title }) => [
          { href: "/careers/" + slug, label: title },
          { href: `/careers/${slug}/apply`, label: `Apply for ${title}` },
        ]),
        { href: "/careers/open-application", label: "Spontaneous application" },
      ],
    },
    { title: "Policies", links: policies },
  ];

  return (
    <PageContent>
      <PhotoHero title="Site map" art="journal" next="directory">
        <p>Find a page, project or article from across Namexlab.</p>
      </PhotoHero>
      <SiteDirectory groups={groups} />
    </PageContent>
  );
}
