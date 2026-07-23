import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import {
  getBlogPosts,
  getResearchArticles,
  getTrades,
} from "@/lib/queries/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  const staticRoutes = [
    "",
    "/about",
    "/journey",
    "/funded-accounts",
    "/strategy",
    "/journal",
    "/market-outlook",
    "/research",
    "/live",
    "/motivation",
    "/investment",
    "/blog",
    "/community",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const [trades, posts, research] = await Promise.all([
    getTrades(100),
    getBlogPosts(100),
    getResearchArticles(100),
  ]);

  const dynamicRoutes = [
    ...trades.map((t) => ({
      url: `${base}/journal/${t.slug}`,
      lastModified: new Date(t.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...research.map((r) => ({
      url: `${base}/research/${r.slug}`,
      lastModified: new Date(r.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...staticRoutes, ...dynamicRoutes];
}
