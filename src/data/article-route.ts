import type { ArticleCard } from "./contracts";

export function isExperiment(article: Pick<ArticleCard, "category">) {
  return article.category === "Lab Experiments";
}

export function articleHref(article: Pick<ArticleCard, "category" | "slug">) {
  const base = isExperiment(article) ? "/insights/experiments" : "/insights";
  return `${base}/${article.slug}`;
}
