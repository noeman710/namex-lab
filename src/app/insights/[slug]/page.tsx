import { getMessages, getLocale } from "@/i18n/server";
import { serviceArt } from "@/lib/portfolio-image";
import { PhotoHero } from "@/components/editorial/photo-hero";
import { getPublication, staticSlugs } from "@/data/publication";
import { PageContent } from "@/components/page-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLink } from "@/components/article-link";
import { Share } from "@/components/share";
import { Action, FeatureSection, Section } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => staticSlugs("articles");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { articles } = await getPublication();
  const article = articles.find((item) => item.slug === slug);
  return { title: article?.title, description: article?.summary };
}
export default async function ArticlePage({ params }: Props) {
  const t = (await getMessages()).insightsDetailPage;

  const { slug } = await params;
  const { articles, services } = await getPublication();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const service = services.find((item) => item.slug === article.service);
  return (
    <PageContent>
      <PhotoHero title={article.title} art={article.image} next="chapter-1">
        <p>{article.summary}</p>
        <p className="meta meta-group">
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString(
              (await getLocale()) === "fr" ? "fr-FR" : "en-GB",
              {
                dateStyle: "long",
                timeZone: "UTC",
              },
            )}
          </time>
          <span>{article.time}</span>
        </p>
        <Share />
      </PhotoHero>

      {article.sections.map(([title, body], index) => (
        <Section
          id={`chapter-${index + 1}`}
          title={title}
          className="article-chapter"
          key={index}
        >
          <div className="article-chapter-text">
            <p className="lead">{body}</p>
          </div>
        </Section>
      ))}
      {service && (
        <FeatureSection
          id="solution"
          title={t.relatedSolution}
          cover={serviceArt(service.slug)}
        >
          <p>{service.summary}</p>
          <Action href={"/solutions/" + service.slug} kind="text">
            {service.name}
          </Action>
        </FeatureSection>
      )}
      <Section id="read-next" title={t.readNext} className="journal-related">
        <div className="article-grid">
          {articles
            .filter((item) => item.slug !== article.slug)
            .slice(0, 3)
            .map((item) => (
              <ArticleLink key={item.slug} article={item} />
            ))}
        </div>
      </Section>
    </PageContent>
  );
}
