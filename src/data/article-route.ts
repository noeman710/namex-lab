import type { ArticleCard } from "./contracts";

export function isExperiment(article: Pick<ArticleCard, "category">) {
  return ["Lab Experiments", "Expériences du lab"].includes(article.category);
}

export function articleHref(article: Pick<ArticleCard, "category" | "slug">) {
  const base = isExperiment(article) ? "/insights/experiments" : "/insights";
  return `${base}/${article.slug}`;
}
