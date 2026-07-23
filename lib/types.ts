/**
 * Domain types mirroring the PostgreSQL schema in supabase/migrations.
 * Keep these in sync with the SQL — they are the single source of truth
 * for the app layer.
 */

export type TradeDirection = "long" | "short";
export type TradeOutcome = "win" | "loss" | "breakeven" | "open";
export type Market = "forex" | "crypto" | "indices" | "commodities" | "stocks";
export type PredictionStatus = "active" | "hit" | "invalidated" | "expired";
export type AccountStatus = "evaluation" | "funded" | "payout" | "breached";
export type ContentStatus = "draft" | "published" | "archived";
export type ContactStatus = "new" | "read" | "replied" | "archived";
export type UserRole = "admin" | "editor" | "member";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
}

export interface TradeImage {
  id: string;
  trade_id: string;
  storage_path: string;
  public_url: string;
  caption: string | null;
  sort_order: number;
  created_at: string;
}

export interface Trade {
  id: string;
  slug: string;
  symbol: string;
  market: Market;
  direction: TradeDirection;
  outcome: TradeOutcome;
  timeframe: string;
  entry_price: number;
  exit_price: number | null;
  stop_loss: number;
  take_profit: number | null;
  risk_reward: number | null;
  result_r: number | null;
  setup_name: string;
  strategy_id: string | null;
  analysis: string | null;
  lessons: string | null;
  is_featured: boolean;
  status: ContentStatus;
  entered_at: string;
  exited_at: string | null;
  created_at: string;
  updated_at: string;
  images?: TradeImage[];
}

export interface FundedAccount {
  id: string;
  firm_name: string;
  account_size: number;
  currency: string;
  status: AccountStatus;
  phase: string | null;
  profit_split: number | null;
  total_payouts: number;
  started_at: string;
  certificate_url: string | null;
  sort_order: number;
  is_visible: boolean;
  created_at: string;
}

export interface Strategy {
  id: string;
  slug: string;
  name: string;
  summary: string;
  content: string | null;
  markets: Market[];
  timeframes: string[];
  status: ContentStatus;
  sort_order: number;
  created_at: string;
}

export interface Prediction {
  id: string;
  slug: string;
  symbol: string;
  market: Market;
  direction: TradeDirection;
  thesis: string;
  invalidation_level: string | null;
  target_level: string | null;
  status: PredictionStatus;
  published_at: string;
  resolved_at: string | null;
  outcome_notes: string | null;
  created_at: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  category: string;
  tags: string[];
  reading_minutes: number;
  status: ContentStatus;
  published_at: string | null;
  author_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  sort_order: number;
}

export interface LiveSession {
  id: string;
  title: string;
  description: string | null;
  youtube_video_id: string | null;
  scheduled_at: string;
  duration_minutes: number | null;
  is_live: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_role: string | null;
  quote: string;
  avatar_url: string | null;
  rating: number;
  is_visible: boolean;
  sort_order: number;
  created_at: string;
}

export interface Subscriber {
  id: string;
  email: string;
  source: string | null;
  is_confirmed: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactStatus;
  created_at: string;
}

export interface SiteSetting {
  key: string;
  value: string;
  updated_at: string;
}

/** Aggregate stats shown on the homepage and admin dashboard. */
export interface TradingStats {
  totalTrades: number;
  winRate: number;
  avgR: number;
  fundedCapital: number;
  yearsActive: number;
  totalPayouts: number;
}
