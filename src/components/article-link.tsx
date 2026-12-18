import { ColorLayers } from "@/components/transitions/color-layers";
import Link from "@/components/transitions/transition-link";
import { ArrowUpRight } from "lucide-react";
import type { ArticleCard } from "@/data/contracts";
import { Cover } from "./ui";
import { articleHref } from "@/data/article-route";

export function ArticleLink({ article }: { article: ArticleCard }) {
  return (
    <Link href={articleHref(article)} className="article-link">
      <Cover name={article.image} />
      <div className="study-caption">
        <div>
          <p className="meta meta-group">
            <span>{article.category}</span>
            <span>{article.time}</span>
          </p>
          <h3 className="sweep-title">
            <ColorLayers />
            <span>{article.title}</span>
          </h3>
          <p>{article.summary}</p>
        </div>
        <ArrowUpRight size={24} aria-hidden="true" />
      </div>
    </Link>
  );
}
