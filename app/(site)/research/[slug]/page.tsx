import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/shared/article-layout";
import { getArticleBySlug, getResearchArticles } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getResearchArticles(100);
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug("research", slug);
  if (!article) return {};
  return createMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/research/${article.slug}`,
    ogType: "article",
    publishedTime: article.published_at ?? undefined,
    tags: article.tags,
  });
}

export default async function ResearchArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug("research", slug);
  if (!article) notFound();

  return (
    <ArticleLayout article={article} basePath="/research" backLabel="All research" />
  );
}
