import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/shared/markdown";
import { Reveal } from "@/components/motion/reveal";
import { articleJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import type { Article } from "@/lib/types";

interface ArticleLayoutProps {
  article: Article;
  basePath: "/blog" | "/research";
  backLabel: string;
}

/** Shared long-form article renderer for blog posts and research pieces. */
export function ArticleLayout({ article, basePath, backLabel }: ArticleLayoutProps) {
  return (
    <article className="container max-w-3xl py-16 sm:py-24">
      <Reveal>
        <Link
          href={basePath}
          className="focus-ring inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {backLabel}
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="outline">{article.category}</Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3" aria-hidden />
              {article.reading_minutes} min read
            </span>
            {article.published_at && (
              <span className="text-xs text-muted-foreground/70">
                {formatDate(article.published_at)}
              </span>
            )}
          </div>
          <h1 className="text-gradient mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-balance text-lg leading-relaxed text-muted-foreground">
            {article.excerpt}
          </p>
        </header>

        <div className="mt-12 border-t border-border/60 pt-10">
          <Markdown content={article.content} />
        </div>

        {article.tags.length > 0 && (
          <footer className="mt-12 flex flex-wrap gap-2 border-t border-border/60 pt-8">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="neutral">
                {tag}
              </Badge>
            ))}
          </footer>
        )}
      </Reveal>

      <script
        type="application/ld+json"
        // Server-generated structured data from trusted CMS fields.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd(article, basePath)),
        }}
      />
    </article>
  );
}
