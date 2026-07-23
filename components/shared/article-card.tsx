import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Article } from "@/lib/types";

/** Card for blog posts and research articles. */
export function ArticleCard({
  article,
  basePath,
}: {
  article: Article;
  basePath: "/blog" | "/research";
}) {
  return (
    <Link
      href={`${basePath}/${article.slug}`}
      className="focus-ring group block rounded-xl"
    >
      <Card hover className="flex h-full flex-col">
        <CardHeader>
          <div className="mb-2 flex items-center gap-3">
            <Badge variant="outline">{article.category}</Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3" aria-hidden />
              {article.reading_minutes} min read
            </span>
          </div>
          <CardTitle className="text-lg transition-colors group-hover:text-primary">
            {article.title}
          </CardTitle>
          <CardDescription className="leading-relaxed">
            {article.excerpt}
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-auto">
          <p className="text-xs text-muted-foreground/70">
            {article.published_at ? formatDate(article.published_at) : "Draft"}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
