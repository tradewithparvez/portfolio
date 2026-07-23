# Invest with Parvez — Premium Trading Brand Website

A production-ready personal brand platform for professional trader
Md. Parvez Hossain. Built to
feel like a premium fintech product — minimal, dark, fast — and to build
authority through **transparency**: documented trades, tracked predictions and
honest numbers, not profit hype.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS ·
shadcn/ui-style components · Framer Motion · Supabase (Postgres, Auth,
Storage) · Netlify · TradingView widgets

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. **The site runs immediately without Supabase** —
every query falls back to curated demo content, so you can explore the full
design before connecting a database.

## Connecting Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. In the Studio **SQL Editor**, run, in order:
   - `supabase/migrations/0001_schema.sql` — tables, enums, indexes, triggers, stats view
   - `supabase/migrations/0002_rls.sql` — Row Level Security policies
   - `supabase/migrations/0003_storage.sql` — storage buckets for chart screenshots
   - `supabase/seed.sql` — optional starter content
3. Copy `.env.local` to `.env.local` and fill in the keys from
   **Project Settings → API**.
4. Create your admin user: **Authentication → Add user** (email + password),
   then promote it:

   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```

5. Sign in at `/admin/login`.

## Project structure

```
app/
  (site)/            Public pages (share navbar/footer layout)
    page.tsx           Home — hero, trust metrics, accounts, timeline,
                       featured trades, predictions, live CTA,
                       testimonials, newsletter
    about/  journey/  funded-accounts/  strategy/
    journal/           Trade journal + [slug] trade breakdowns
    market-outlook/    Tracked predictions
    research/  blog/   Long-form content + [slug] articles
    live/  motivation/  investment/  community/  contact/
  admin/
    login/             Public login page
    (dashboard)/       Protected: dashboard, trades CRUD, content,
                       messages, subscribers
  sitemap.ts robots.ts layout.tsx globals.css
components/
  ui/                Primitives (button, card, badge, input, …)
  motion/            Framer Motion wrappers (Reveal, Counter)
  shared/            Composed molecules (cards, section, page header, …)
  home/              Homepage organisms (one file per section)
  layout/  forms/  admin/
lib/
  supabase/          public (cacheable reads) · server (auth) ·
                     admin (service role) · client (browser)
  queries/content.ts Read layer with demo-content fallback
  actions/           Server Actions (newsletter, contact, auth, trades)
  validations.ts     Zod schemas shared by forms and actions
  seo.ts constants.ts types.ts utils.ts data/fallback.ts
supabase/
  migrations/  seed.sql
middleware.ts        Session refresh + /admin gating
netlify.toml         Netlify + Next.js runtime config
```

### Architecture notes

- **Rendering:** public pages are Server Components with ISR
  (`revalidate = 300–3600`). Only `/admin` is dynamic — it reads auth
  cookies. This keeps Lighthouse scores high and hosting costs low.
- **Data access:** three Supabase clients with distinct trust levels.
  Public reads use a cookie-less anon client (cacheable). Auth flows use the
  SSR cookie client. Trusted writes (forms, admin mutations) use the
  service-role client **after** the caller's session and `admin` role are
  verified server-side.
- **Security layers:** middleware redirect → admin layout role check →
  per-action `requireAdmin()` → RLS policies in Postgres. Each layer assumes
  the previous one failed.
- **Forms:** Server Actions + `useActionState`, Zod validation on the
  server, honeypot fields for spam, accessible error announcements.
- **Optimistic UI:** admin trade deletion uses `useOptimistic` — the row
  disappears instantly and reverts automatically if the action fails.
- **Trust metrics** on the homepage come from the `trading_stats` SQL view —
  derived from the actual journal, never hand-typed.
- **Styling:** design tokens as CSS variables in `globals.css`; rebrand by
  editing `lib/constants.ts` (copy/links) and the token block (colors).

## Content management

- **Trades** — full CRUD in `/admin/trades` (create, publish, feature,
  optimistic delete). Chart screenshots upload to the `trade-charts` storage
  bucket and attach via the `trade_images` table.
- **Blog & research articles** — full CRUD in `/admin/content`: create via
  "New article", click a title (or the pencil) to edit, trash icon to delete
  (optimistic). Slugs are generated from the title on create and preserved on
  edit so published URLs never break; `published_at` is stamped the first
  time an article goes live. Leave "Reading minutes" blank to auto-calculate
  from word count.
- **Predictions / accounts / testimonials / milestones** — managed in
  Supabase Studio today. To build editors, copy the article pattern
  (`lib/actions/articles.ts` + `components/admin/article-form.tsx`).
- Articles are markdown; the renderer (`components/shared/markdown.tsx`)
  supports headings, lists, bold/italics and never injects raw HTML.

## Scripts

| Command             | Purpose                       |
| ------------------- | ----------------------------- |
| `npm run dev`       | Development server            |
| `npm run build`     | Production build              |
| `npm run start`     | Serve the production build    |
| `npm run lint`      | ESLint via Next.js            |
| `npm run typecheck` | TypeScript, no emit           |

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full Netlify + Cloudflare DNS
guide, environment variable reference and post-deploy checklist.

## Design principles

Dark-first, mobile-first, WCAG-conscious (semantic landmarks, focus rings,
`aria-current`, reduced-motion support), large typography, glassmorphism used
sparingly, and no exaggerated profit claims anywhere in the copy — losses are
presented as part of the product, because for a credible trading brand, they
are.
