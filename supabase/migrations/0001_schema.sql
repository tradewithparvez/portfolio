-- ============================================================================
-- 0001_schema.sql — Core schema
-- Run order: 0001 → 0002 (RLS) → 0003 (storage) → seed.sql (optional)
-- Apply via Supabase Studio SQL editor or `supabase db push`.
-- ============================================================================

-- Enums -----------------------------------------------------------------------

create type user_role as enum ('admin', 'editor', 'member');
create type trade_direction as enum ('long', 'short');
create type trade_outcome as enum ('win', 'loss', 'breakeven', 'open');
create type market_type as enum ('forex', 'crypto', 'indices', 'commodities', 'stocks');
create type content_status as enum ('draft', 'published', 'archived');
create type prediction_status as enum ('active', 'hit', 'invalidated', 'expired');
create type account_status as enum ('evaluation', 'funded', 'payout', 'breached');
create type contact_status as enum ('new', 'read', 'replied', 'archived');
create type article_type as enum ('blog', 'research');

-- Users / profiles ------------------------------------------------------------
-- Mirrors auth.users; created automatically by trigger on signup.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  role user_role not null default 'member',
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Strategies ------------------------------------------------------------------

create table public.strategies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text not null,
  content text,
  markets market_type[] not null default '{}',
  timeframes text[] not null default '{}',
  status content_status not null default 'draft',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Trades ----------------------------------------------------------------------

create table public.trades (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  symbol text not null,
  market market_type not null,
  direction trade_direction not null,
  outcome trade_outcome not null default 'open',
  timeframe text not null,
  entry_price numeric(18, 6) not null check (entry_price > 0),
  exit_price numeric(18, 6) check (exit_price is null or exit_price > 0),
  stop_loss numeric(18, 6) not null check (stop_loss > 0),
  take_profit numeric(18, 6) check (take_profit is null or take_profit > 0),
  risk_reward numeric(6, 2),
  result_r numeric(6, 2),
  setup_name text not null,
  strategy_id uuid references public.strategies (id) on delete set null,
  analysis text,
  lessons text,
  is_featured boolean not null default false,
  status content_status not null default 'draft',
  entered_at timestamptz not null,
  exited_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Composite index matches the journal's default query:
-- published trades, newest first.
create index trades_published_idx
  on public.trades (status, entered_at desc);
create index trades_featured_idx
  on public.trades (is_featured, entered_at desc)
  where status = 'published';
create index trades_strategy_idx on public.trades (strategy_id);

-- Trade images (chart screenshots in Supabase Storage) ------------------------

create table public.trade_images (
  id uuid primary key default gen_random_uuid(),
  trade_id uuid not null references public.trades (id) on delete cascade,
  storage_path text not null,
  public_url text not null,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index trade_images_trade_idx on public.trade_images (trade_id, sort_order);

-- Funded accounts -------------------------------------------------------------

create table public.funded_accounts (
  id uuid primary key default gen_random_uuid(),
  firm_name text not null,
  account_size numeric(14, 2) not null check (account_size > 0),
  currency text not null default 'USD',
  status account_status not null default 'evaluation',
  phase text,
  profit_split numeric(5, 2) check (profit_split between 0 and 100),
  total_payouts numeric(14, 2) not null default 0,
  started_at date not null,
  certificate_url text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

create index funded_accounts_visible_idx
  on public.funded_accounts (is_visible, sort_order);

-- Predictions / market outlook -------------------------------------------------

create table public.predictions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  symbol text not null,
  market market_type not null,
  direction trade_direction not null,
  thesis text not null,
  invalidation_level text,
  target_level text,
  status prediction_status not null default 'active',
  published_at timestamptz not null default now(),
  resolved_at timestamptz,
  outcome_notes text,
  created_at timestamptz not null default now()
);

create index predictions_published_idx
  on public.predictions (published_at desc);
create index predictions_status_idx on public.predictions (status);

-- Articles (blog + research share one table, split by type) -------------------

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  type article_type not null default 'blog',
  title text not null,
  excerpt text not null,
  content text not null,
  cover_image_url text,
  category text not null default 'General',
  tags text[] not null default '{}',
  reading_minutes int not null default 5 check (reading_minutes > 0),
  status content_status not null default 'draft',
  published_at timestamptz,
  author_id uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (type, slug)
);

create index articles_published_idx
  on public.articles (type, status, published_at desc);

-- Journey milestones ----------------------------------------------------------

create table public.milestones (
  id uuid primary key default gen_random_uuid(),
  year text not null,
  title text not null,
  description text not null,
  sort_order int not null default 0
);

-- Live sessions ---------------------------------------------------------------

create table public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  youtube_video_id text,
  scheduled_at timestamptz not null,
  duration_minutes int check (duration_minutes > 0),
  is_live boolean not null default false,
  created_at timestamptz not null default now()
);

create index live_sessions_schedule_idx on public.live_sessions (scheduled_at);

-- Testimonials ----------------------------------------------------------------

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text,
  quote text not null,
  avatar_url text,
  rating int not null default 5 check (rating between 1 and 5),
  is_visible boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index testimonials_visible_idx
  on public.testimonials (is_visible, sort_order);

-- Subscribers -----------------------------------------------------------------

create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text,
  is_confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Contact messages ------------------------------------------------------------

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status contact_status not null default 'new',
  created_at timestamptz not null default now()
);

create index contact_messages_status_idx
  on public.contact_messages (status, created_at desc);

-- Site settings (key/value) ---------------------------------------------------

create table public.site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

-- updated_at trigger ----------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trades_set_updated_at
  before update on public.trades
  for each row execute function public.set_updated_at();

create trigger articles_set_updated_at
  before update on public.articles
  for each row execute function public.set_updated_at();

-- Aggregate stats view --------------------------------------------------------
-- Powers the homepage trust metrics: always derived from real journal data,
-- never hand-edited. security_invoker so RLS on the underlying tables applies.

create or replace view public.trading_stats
with (security_invoker = true) as
select
  count(*) filter (where t.status = 'published')            as total_trades,
  round(
    100.0 * count(*) filter (where t.status = 'published' and t.outcome = 'win')
    / nullif(count(*) filter (
        where t.status = 'published' and t.outcome in ('win', 'loss')
      ), 0),
    1
  )                                                          as win_rate,
  round(avg(t.result_r) filter (where t.status = 'published'), 2) as avg_r,
  (
    select coalesce(sum(a.account_size), 0)
    from public.funded_accounts a
    where a.is_visible and a.status in ('funded', 'payout')
  )                                                          as funded_capital,
  (
    select coalesce(sum(a.total_payouts), 0)
    from public.funded_accounts a
    where a.is_visible
  )                                                          as total_payouts,
  greatest(
    date_part('year', now())
      - coalesce((
          select min(date_part('year', m_at))
          from (select min(entered_at) as m_at from public.trades) s
        ), date_part('year', now())),
    1
  )                                                          as years_active
from public.trades t;
