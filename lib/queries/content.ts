/**
 * Public read layer. Every query degrades gracefully to demo content when
 * Supabase is unconfigured/empty, so the site always renders. All functions
 * run in Server Components via the cookie-less client, keeping pages
 * ISR-cacheable (`export const revalidate` on each page controls freshness).
 */

import { createPublicClient } from "@/lib/supabase/public";
import {
  fallbackAccounts,
  fallbackArticles,
  fallbackLiveSessions,
  fallbackMilestones,
  fallbackPredictions,
  fallbackResearch,
  fallbackStats,
  fallbackTestimonials,
  fallbackTrades,
} from "@/lib/data/fallback";
import type {
  Article,
  FundedAccount,
  LiveSession,
  Milestone,
  Prediction,
  Testimonial,
  Trade,
  TradingStats,
} from "@/lib/types";

async function query<T>(
  fallback: T,
  run: (
    db: NonNullable<ReturnType<typeof createPublicClient>>,
  ) => PromiseLike<{ data: unknown; error: unknown }>,
): Promise<T> {
  const db = createPublicClient();
  if (!db) return fallback;
  try {
    const { data, error } = await run(db);
    if (error || !data || (Array.isArray(data) && data.length === 0)) {
      return fallback;
    }
    return data as T;
  } catch {
    return fallback;
  }
}

export function getTrades(limit = 50): Promise<Trade[]> {
  return query(fallbackTrades.slice(0, limit), (db) =>
    db
      .from("trades")
      .select("*, images:trade_images(*)")
      .eq("status", "published")
      .order("entered_at", { ascending: false })
      .limit(limit),
  );
}

export function getFeaturedTrades(limit = 3): Promise<Trade[]> {
  return query(
    fallbackTrades.filter((t) => t.is_featured).slice(0, limit),
    (db) =>
      db
        .from("trades")
        .select("*, images:trade_images(*)")
        .eq("status", "published")
        .eq("is_featured", true)
        .order("entered_at", { ascending: false })
        .limit(limit),
  );
}

export async function getTradeBySlug(slug: string): Promise<Trade | null> {
  const fallback = fallbackTrades.find((t) => t.slug === slug) ?? null;
  const db = createPublicClient();
  if (!db) return fallback;
  try {
    const { data, error } = await db
      .from("trades")
      .select("*, images:trade_images(*)")
      .eq("status", "published")
      .eq("slug", slug)
      .maybeSingle();
    if (error || !data) return fallback;
    return data as Trade;
  } catch {
    return fallback;
  }
}

export function getFundedAccounts(): Promise<FundedAccount[]> {
  return query(fallbackAccounts, (db) =>
    db
      .from("funded_accounts")
      .select("*")
      .eq("is_visible", true)
      .order("sort_order", { ascending: true }),
  );
}

export function getMilestones(): Promise<Milestone[]> {
  return query(fallbackMilestones, (db) =>
    db.from("milestones").select("*").order("sort_order", { ascending: true }),
  );
}

export function getPredictions(limit = 20): Promise<Prediction[]> {
  return query(fallbackPredictions.slice(0, limit), (db) =>
    db
      .from("predictions")
      .select("*")
      .order("published_at", { ascending: false })
      .limit(limit),
  );
}

export function getTestimonials(): Promise<Testimonial[]> {
  return query(fallbackTestimonials, (db) =>
    db
      .from("testimonials")
      .select("*")
      .eq("is_visible", true)
      .order("sort_order", { ascending: true }),
  );
}

function getArticles(
  type: "blog" | "research",
  fallback: Article[],
  limit = 20,
): Promise<Article[]> {
  return query(fallback.slice(0, limit), (db) =>
    db
      .from("articles")
      .select("*")
      .eq("type", type)
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(limit),
  );
}

export function getBlogPosts(limit = 20): Promise<Article[]> {
  return getArticles("blog", fallbackArticles, limit);
}

export function getResearchArticles(limit = 20): Promise<Article[]> {
  return getArticles("research", fallbackResearch, limit);
}

export async function getArticleBySlug(
  type: "blog" | "research",
  slug: string,
): Promise<Article | null> {
  const source = type === "blog" ? fallbackArticles : fallbackResearch;
  const fallback = source.find((a) => a.slug === slug) ?? null;
  const db = createPublicClient();
  if (!db) return fallback;
  try {
    const { data, error } = await db
      .from("articles")
      .select("*")
      .eq("type", type)
      .eq("status", "published")
      .eq("slug", slug)
      .maybeSingle();
    if (error || !data) return fallback;
    return data as Article;
  } catch {
    return fallback;
  }
}

export function getUpcomingSessions(): Promise<LiveSession[]> {
  return query(fallbackLiveSessions, (db) =>
    db
      .from("live_sessions")
      .select("*")
      .gte("scheduled_at", new Date().toISOString())
      .order("scheduled_at", { ascending: true })
      .limit(6),
  );
}

/**
 * Aggregate trust metrics. In production these come from the
 * `trading_stats` view (see migrations) so the numbers always reflect the
 * actual journal — never hand-edited.
 */
export async function getTradingStats(): Promise<TradingStats> {
  const db = createPublicClient();
  if (!db) return fallbackStats;
  try {
    const { data, error } = await db
      .from("trading_stats")
      .select("*")
      .maybeSingle();
    if (error || !data) return fallbackStats;
    return {
      totalTrades: Number(data.total_trades ?? 0),
      winRate: Number(data.win_rate ?? 0),
      avgR: Number(data.avg_r ?? 0),
      fundedCapital: Number(data.funded_capital ?? 0),
      yearsActive: Number(data.years_active ?? 0),
      totalPayouts: Number(data.total_payouts ?? 0),
    };
  } catch {
    return fallbackStats;
  }
}
