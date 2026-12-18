import { getClientMessages, getMessages } from "@/i18n/server";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { portfolioImage } from "@/lib/portfolio-image";
import { getPublication } from "@/data/publication";
import { articleHref } from "@/data/article-route";
import type { Metadata } from "next";
import { SiteDirectory } from "./site-directory";
import { PageContent } from "@/components/page-content";
import { policies } from "@/content/studio";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).sitemapPage;
  return { title: t.siteMap };
}

export default async function SiteMapPage() {
  const t = (await getMessages()).sitemapPage;

  const { articles, jobs, projects, services } = await getPublication();
  const groups = [
    {
      title: t.studio,
      links: [
        { href: "/", label: t.home },
        { href: "/the-lab", label: t.theLab },
        { href: "/contact", label: t.contact },
        { href: "/contact/project", label: t.startAProject },
      ],
    },
    {
      title: t.solutions,
      links: [
        { href: "/solutions", label: t.allSolutions },
        ...services.map(({ slug, name }) => ({
          href: "/solutions/" + slug,
          label: name,
        })),
      ],
    },
    {
      title: t.work,
      links: [
        { href: "/work", label: t.allProjects },
        ...projects.map(({ slug, title, image }) => ({
          href: "/work/" + slug,
          image: portfolioImage(image),
          label: title,
        })),
      ],
    },
    {
      title: t.insights,
      links: [
        { href: "/insights", label: t.allInsights },
        ...articles.map((article) => ({
          href: articleHref(article),
          label: article.title,
        })),
      ],
    },
    {
      title: t.careers,
      links: [
        { href: "/careers", label: t.careersOverview },
        ...jobs.flatMap(({ slug, title }) => [
          { href: "/careers/" + slug, label: title },
          { href: `/careers/${slug}/apply`, label: `${t.applyFor} ${title}` },
        ]),
        { href: "/careers/open-application", label: t.spontaneousApplication },
      ],
    },
    { title: t.policies, links: policies((await getClientMessages()).links) },
  ];

  return (
    <PageContent>
      <PhotoHero title={t.siteMap} art="journal" next="directory">
        <p>{t.findAPageProjectOrArticle}</p>
      </PhotoHero>
      <SiteDirectory groups={groups} />
    </PageContent>
  );
}
