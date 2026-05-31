# Trichy Insight — White-Label Tamil News CMS

A Tamil-language hyper-local news CMS built for white-label deployment. Each publisher deploys their own copy and customises everything through the Admin → Settings panel.

## Run & Operate

| Command | Purpose |
|---|---|
| `pnpm --filter @workspace/trichy-insight run dev` | Frontend dev server (port 5173) |
| `pnpm --filter @workspace/api-server run dev` | API server (port 8080) |
| `pnpm --filter @workspace/trichy-insight run build` | Production frontend build |
| `pnpm --filter @workspace/api-server run build` | Production API bundle |
| `pnpm run typecheck` | Full workspace typecheck |

**Required env vars:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET`, `YOUTUBE_REFRESH_TOKEN`

## Stack

- **Frontend:** React 18 + Vite + Tailwind CSS v4 + shadcn/ui (artifacts/trichy-insight)
- **API:** Express 5 (artifacts/api-server), port from `PORT` env var
- **Database:** Supabase (external PostgreSQL) — Supabase JS client on both frontend and API
- **Monorepo:** pnpm workspaces, TypeScript 5.9 composite projects
- **Build:** esbuild (API), Vite (frontend)

## Where things live

```
artifacts/trichy-insight/src/
  contexts/SiteSettingsContext.tsx   ← white-label settings provider + types + defaults
  components/admin/AdminSiteSettings.tsx  ← full settings panel UI
  components/Navbar.tsx              ← driven by useSiteSettings()
  components/Footer.tsx              ← driven by useSiteSettings()
  pages/Admin.tsx                    ← tabbed CMS (Settings tab includes AdminSiteSettings)
  integrations/supabase/types.ts     ← Supabase type definitions (includes site_settings)

artifacts/api-server/src/routes/
  site-settings.ts   ← GET/PUT /api/site-settings
  rss.ts             ← reads domain/site_name from site_settings table
  sitemap.ts         ← reads domain/site_name from site_settings table
  reels.ts           ← Instagram/YouTube/Facebook publish (resumable upload API)
  push.ts            ← Web push notifications

supabase/migrations/
  20260505000001_site_settings.sql   ← site_settings table (single-row JSONB config)
```

## Architecture decisions

- **White-label via single-row JSONB table:** `site_settings` (id=1) stores all branding/config as JSON. New publishers deploy, log into admin, and fill in Settings tab — no code changes needed.
- **SiteSettingsProvider wraps entire app:** loads settings from Supabase on mount, updates CSS `--primary` variable dynamically so Tailwind theme tokens respond to color changes instantly.
- **API server reads site_settings directly from Supabase** (not via internal HTTP) for RSS, sitemaps, and push — keeps latency low and avoids circular dependencies.
- **Instagram uses resumable upload API** (`rupload.facebook.com`) instead of URL-based ingestion — fixed persistent error 2207076.
- **YouTube OAuth:** refresh token stored in `YOUTUBE_REFRESH_TOKEN` secret; re-authorize via `/api/oauth/youtube/start` when expired.

## Product

- **News CMS:** write, publish, schedule articles with AI assistance and SEO fields
- **Multi-channel publishing:** one-click publish to Instagram Reels, YouTube Shorts, Facebook
- **Video Reel creator:** AI script → TTS → FFmpeg encode → publish pipeline
- **RSS + Google News sitemap:** auto-generated, domain-aware from site_settings
- **Google Publisher Center:** SwG publication ID configurable from Settings panel
- **Web push notifications:** VAPID-based, email configurable from Settings panel
- **Analytics dashboard:** page view events tracked in Supabase
- **Ad manager:** slot-based ads with impression/click tracking

## User preferences

- Tamil-language UI for end-users; English for admin/technical labels
- Keep FFmpeg encode params in sync between `renderReel()` (~line 368) and streaming handler (~line 691) in reels.ts

## Gotchas

- `site_settings` table must exist in Supabase before the frontend loads (migration: `20260505000001_site_settings.sql`)
- When adding new tables, update `artifacts/trichy-insight/src/integrations/supabase/types.ts` manually (no auto-codegen)
- Two FFmpeg encode blocks in `reels.ts` must stay in sync (renderReel + streaming handler)
- YouTube refresh tokens expire after ~6 months of inactivity — re-auth via `/api/oauth/youtube/start`
- `www.trichyinsight.online` → `trichyinsight.online` 301 redirect is handled in `app.ts` middleware
