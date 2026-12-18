import { notFound } from "next/navigation";
import ArticlePage, { generateMetadata } from "../../[slug]/page";
import { getPublication, loadPublication } from "@/data/publication";
import { isExperiment } from "@/data/article-route";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () =>
  (await loadPublication("en")).articles
    .filter(isExperiment)
    .map(({ slug }) => ({ slug }));
export { generateMetadata };
export default async function ExperimentPage(props: Props) {
  const { slug } = await props.params;
  const { articles } = await getPublication();
  if (
    !articles.some((article) => article.slug === slug && isExperiment(article))
  )
    notFound();
  return <ArticlePage {...props} />;
}
