# Deployment Guide — Netlify + Cloudflare DNS

## 1. Prerequisites

- The repo pushed to GitHub/GitLab/Bitbucket
- A Supabase project with migrations applied (see README)
- A Netlify account, and a Cloudflare account managing your domain

## 2. Netlify setup

1. **Add new site → Import an existing project** and pick the repo.
2. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Plugin: `@netlify/plugin-nextjs` (handles SSR, ISR, middleware and
     image optimization for the App Router)
   - Node version: 20
3. **Site configuration → Environment variables** — add:

   | Variable | Scope | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | All | Supabase → Settings → API |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | All | Public-safe (RLS enforced) |
   | `SUPABASE_SERVICE_ROLE_KEY` | All | **Secret** — server-only usage |
   | `NEXT_PUBLIC_SITE_URL` | All | `https://yourdomain.com` (no trailing slash) |
   | `NEXT_PUBLIC_YOUTUBE_CHANNEL_ID` | All | Optional — enables the live embed |

4. Deploy. Verify the Netlify subdomain (`your-site.netlify.app`) renders
   correctly before touching DNS.

## 3. Cloudflare DNS

1. In **Netlify → Domain management**, add your custom domain (apex +
   `www`). Netlify shows the records it needs.
2. In **Cloudflare → DNS**, create:

   | Type | Name | Content | Proxy |
   | --- | --- | --- | --- |
   | `CNAME` | `www` | `your-site.netlify.app` | **DNS only (grey cloud)** |
   | `CNAME`* | `@` | `apex-loadbalancer.netlify.com` | **DNS only (grey cloud)** |

   \* Cloudflare supports CNAME flattening at the apex. Alternatively use
   Netlify's A record `75.2.60.5`.

3. **Keep the proxy OFF (grey cloud)** at least until Netlify has issued its
   Let's Encrypt certificate — an orange-cloud proxy during issuance causes
   validation loops. After the cert is live you may enable the proxy;
   if you do, set Cloudflare SSL/TLS mode to **Full (strict)**.
4. In Netlify, set the primary domain and enable **Force HTTPS**.

## 4. Supabase production hardening

- **Auth → URL Configuration:** set Site URL to your production domain and
  add it to the redirect allow-list.
- Confirm RLS is enabled on every table (`0002_rls.sql` does this — verify
  in Database → Tables, each should show a shield).
- Narrow `next.config.ts` image `remotePatterns` from `*.supabase.co` to
  your exact project ref.
- Create the admin user and promote the role (README §4).

## 5. Post-deploy checklist

- [ ] `https://yourdomain.com/sitemap.xml` and `/robots.txt` respond
- [ ] `/admin` redirects to `/admin/login` when signed out
- [ ] Contact + newsletter forms write rows to Supabase
- [ ] Trade journal pages render from the database (not demo content —
      demo data appears only when queries return nothing)
- [ ] Lighthouse: run against the production URL — Performance/SEO/Best
      Practices/Accessibility should be 90+ (static ISR pages, no blocking
      third parties; the TradingView ticker loads post-hydration)
- [ ] Submit the sitemap in Google Search Console

## 6. Ongoing

- Content updates appear within each page's ISR window (5 min for
  trades/predictions, 60 min for articles) — no redeploy needed.
- Rotate the service-role key if it ever leaks; it exists only in Netlify
  env vars, never in the client bundle (`lib/supabase/admin.ts` is
  `server-only`).
- Dependabot/Renovate recommended: `next`, `@supabase/*` and
  `framer-motion` move quickly.
