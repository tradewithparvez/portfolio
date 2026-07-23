import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

interface SeoInput {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
}

/**
 * Consistent per-page metadata: canonical URL, Open Graph and Twitter cards.
 * `metadataBase` is set in the root layout, so paths here can be relative.
 */
export function createMetadata({
  title,
  description,
  path,
  ogType = "website",
  publishedTime,
  tags,
}: SeoInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: ogType,
      ...(ogType === "article" && publishedTime ? { publishedTime, tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** JSON-LD structured data for the site owner (rendered in the root layout). */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.ownerName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Professional Trader",
    sameAs: Object.values(siteConfig.links),
  };
}

export function articleJsonLd(article: {
  title: string;
  excerpt: string;
  slug: string;
  published_at: string | null;
  updated_at: string;
  category: string;
}, basePath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    url: `${siteConfig.url}${basePath}/${article.slug}`,
    datePublished: article.published_at ?? undefined,
    dateModified: article.updated_at,
    articleSection: article.category,
    author: {
      "@type": "Person",
      name: siteConfig.ownerName,
      url: siteConfig.url,
    },
  };
}
