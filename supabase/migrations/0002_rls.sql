-- ============================================================================
-- 0002_rls.sql — Row Level Security
--
-- Model:
--   · Anonymous visitors  → read published/visible content only.
--   · Authenticated admin → full read/write on everything.
--   · Public forms (newsletter, contact) are inserted via the service-role
--     key in server actions, which bypasses RLS — so NO anon insert policies
--     are needed. Nothing user-facing ever writes directly from the browser.
-- ============================================================================

-- Helper: is the current user an admin?
-- security definer so it can read profiles regardless of the caller's RLS.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Enable RLS everywhere --------------------------------------------------------

alter table public.profiles         enable row level security;
alter table public.strategies       enable row level security;
alter table public.trades           enable row level security;
alter table public.trade_images     enable row level security;
alter table public.funded_accounts  enable row level security;
alter table public.predictions      enable row level security;
alter table public.articles         enable row level security;
alter table public.milestones       enable row level security;
alter table public.live_sessions    enable row level security;
alter table public.testimonials     enable row level security;
alter table public.subscribers      enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings    enable row level security;

-- profiles: users see their own row; admins see all.
create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));
-- Role changes are done via SQL/service role only — the with check above
-- prevents users from promoting themselves.

-- Published/visible content: public read, admin write ------------------------

create policy "trades_public_read" on public.trades
  for select using (status = 'published' or public.is_admin());
create policy "trades_admin_write" on public.trades
  for all using (public.is_admin()) with check (public.is_admin());

create policy "trade_images_public_read" on public.trade_images
  for select using (
    exists (
      select 1 from public.trades t
      where t.id = trade_id and (t.status = 'published' or public.is_admin())
    )
  );
create policy "trade_images_admin_write" on public.trade_images
  for all using (public.is_admin()) with check (public.is_admin());

create policy "strategies_public_read" on public.strategies
  for select using (status = 'published' or public.is_admin());
create policy "strategies_admin_write" on public.strategies
  for all using (public.is_admin()) with check (public.is_admin());

create policy "funded_accounts_public_read" on public.funded_accounts
  for select using (is_visible or public.is_admin());
create policy "funded_accounts_admin_write" on public.funded_accounts
  for all using (public.is_admin()) with check (public.is_admin());

create policy "predictions_public_read" on public.predictions
  for select using (true);
create policy "predictions_admin_write" on public.predictions
  for all using (public.is_admin()) with check (public.is_admin());

create policy "articles_public_read" on public.articles
  for select using (status = 'published' or public.is_admin());
create policy "articles_admin_write" on public.articles
  for all using (public.is_admin()) with check (public.is_admin());

create policy "milestones_public_read" on public.milestones
  for select using (true);
create policy "milestones_admin_write" on public.milestones
  for all using (public.is_admin()) with check (public.is_admin());

create policy "live_sessions_public_read" on public.live_sessions
  for select using (true);
create policy "live_sessions_admin_write" on public.live_sessions
  for all using (public.is_admin()) with check (public.is_admin());

create policy "testimonials_public_read" on public.testimonials
  for select using (is_visible or public.is_admin());
create policy "testimonials_admin_write" on public.testimonials
  for all using (public.is_admin()) with check (public.is_admin());

-- Private tables: admin only (writes come from the service role) --------------

create policy "subscribers_admin_read" on public.subscribers
  for select using (public.is_admin());
create policy "subscribers_admin_write" on public.subscribers
  for all using (public.is_admin()) with check (public.is_admin());

create policy "contact_messages_admin_read" on public.contact_messages
  for select using (public.is_admin());
create policy "contact_messages_admin_write" on public.contact_messages
  for all using (public.is_admin()) with check (public.is_admin());

create policy "site_settings_public_read" on public.site_settings
  for select using (true);
create policy "site_settings_admin_write" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());
