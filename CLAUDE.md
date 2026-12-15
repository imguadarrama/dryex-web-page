@AGENTS.md

# Dryex — landing page

Live site: https://www.dryex.com.mx

Lead-gen site for a drywall company: every CTA sends the visitor to WhatsApp for a quote.
Next.js (App Router) + TypeScript + CSS Modules. Static export served as Cloudflare Workers static assets (`wrangler.jsonc`).

## Commands
- `npm run dev` / `npm run build` (outputs `out/`) / `npm start` (serves `out/`) / `npm run preview` (`wrangler dev`) / `npm run lint` / `npm run typecheck`

## Rules
- **Static export only** (`output: "export"`): no API routes, Server Actions, `cookies()`, ISR, redirects/headers in config, or `next/image` optimization. Keep `cacheComponents` off. Response headers go in `public/_headers`.
- **Mobile first**: base CSS targets phones; use `min-width` media queries only (md 48em, lg 64em). Touch targets ≥ 48px.
- **Server Components by default.** Client code only in small islands (`components/analytics/TrackedLink.tsx`, `components/ui/TypewriterWord.tsx`).
- **All UI text is Spanish (es-MX)** and lives in `src/content/`, never hardcoded in components.
- **Business data** (name, URL, WhatsApp, address, assets) only in `src/config/site.ts`.
- **Every WhatsApp CTA uses `WhatsAppLink`** (tracks `whatsapp_click` with `cta_location`). New events go in the `AnalyticsEvents` type in `src/lib/analytics.ts`; tags are configured in GTM, not in code.
- **Design tokens** only in `src/styles/globals.css`.
- **Semantic HTML**: one `<h1>` per page, sections via `Section` (`<section aria-labelledby>` + `<h2>`). Metadata via `buildPageMetadata()`, JSON-LD via `<JsonLd>` (`src/lib/seo.ts`).
- New routes: add to `routes` in `src/app/sitemap.ts`.
- **Gradual release**: every home section has a status in `src/config/release.ts` (`"preview"` = only PR previews into `develop` and `npm run dev`; `"live"` = everywhere, so the dev site mirrors production). New sections start as `"preview"`; add them to the `sections` list in `src/app/page.tsx`. Anything that links to or describes a section (nav, hero previews, JSON-LD) checks `isSectionVisible`.

## Env (`.env.example`)
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_RELEASE_STAGE` (set by CI: `preview` on PR previews into `develop`, `production` elsewhere). They're inlined at build time, so rebuild after changing them. `src/config/env.ts` validates them: production builds fail when the site URL or WhatsApp number (52 + 10 digits) is missing or malformed.

## Deploy
GitHub Actions (`.github/workflows/ci-cd.yml`) deploys with Wrangler: `main` → `--env production` (Worker `dryex`; custom domain = host of the `production` environment's `NEXT_PUBLIC_SITE_URL`, passed as `--domain` by the workflow, never hardcoded in code or the workflow, only mentioned in docs; apex redirects to www via a Cloudflare Redirect Rule), `develop` → `--env dev` (`dryex-dev`, noindex), PRs → preview alias `pr-<n>` on `dryex-dev`. Env values come from the GitHub Environments `production` / `dev`. Don't connect the Cloudflare project to Git (double deploys).
