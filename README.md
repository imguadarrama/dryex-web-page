# Dryex

Live site: https://www.dryex.com.mx

Landing page for Dryex (drywall installation). Static site built with Next.js. Every CTA sends the visitor to WhatsApp for a quote.

The site's UI copy is Spanish (es-MX) and lives in `src/content/`. Business data (name, URL, WhatsApp, address, assets) lives in `src/config/site.ts`.

## Development

Requires Node.js 20.9 or later.

```bash
cp .env.example .env.local   # edit the values
npm install
npm run dev
```

Other scripts:

- `npm run build`: static export to `out/`
- `npm start`: preview the built `out/` folder locally
- `npm run lint`
- `npm run typecheck`: generates Next's types, then runs `tsc --noEmit` (works on a fresh clone)

`NEXT_PUBLIC_*` variables are inlined at build time, so rebuild after changing them. Production builds fail if `NEXT_PUBLIC_SITE_URL` or `NEXT_PUBLIC_WHATSAPP_NUMBER` is missing or malformed. They also warn when the WhatsApp number is still the placeholder or the GTM ID is empty.

## Deploy (Cloudflare Workers + GitHub Actions)

The `out/` folder is served as [Workers static assets](https://developers.cloudflare.com/workers/static-assets/) (`wrangler.jsonc`). GitHub Actions (`.github/workflows/ci-cd.yml`) runs lint and typecheck on every push and PR, then deploys:

| Trigger | Environment | Worker | URL |
| --- | --- | --- | --- |
| Push to `main` | `production` | `dryex` | `NEXT_PUBLIC_SITE_URL` of the `production` environment (custom domain; the apex redirects to www) |
| Push to `develop` | `dev` | `dryex-dev` | `https://dryex-dev.<subdomain>.workers.dev` (noindex) |
| Pull request | `dev` | `dryex-dev` (preview version) | `https://pr-<number>-dryex-dev.<subdomain>.workers.dev`, posted as a PR comment |

Workflow: branch off `develop` → PR into `develop` (preview URL) → merge (dev site) → PR `develop` → `main` → merge (production).

The Cloudflare project is **not** connected to Git; Actions does every deploy. Don't enable Workers Builds or you'll deploy twice.

### One-time setup

1. **Cloudflare**: set up a workers.dev subdomain (Workers & Pages → Settings). Create an API token from the **Edit Cloudflare Workers** template, scoped to this account.
2. **GitHub → Settings → Environments**: create `production` (deployment branches: `main` only) and `dev` (leave unrestricted; PR previews deploy from `refs/pull/*`). Add these **variables** to each:
   - `NEXT_PUBLIC_SITE_URL`: that environment's URL from the table above. In `production` it's the public `https://www.<domain>`; the workflow attaches its host to the Worker as the custom domain.
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - `NEXT_PUBLIC_GTM_ID` (can be empty on `dev`)
3. **GitHub → Settings → Secrets and variables → Actions** (repository level): secret `CLOUDFLARE_API_TOKEN`, variable `CLOUDFLARE_ACCOUNT_ID`.
4. **Domain** (zone on Cloudflare): the production deploy creates the `www` custom domain from `NEXT_PUBLIC_SITE_URL` (`wrangler deploy --domain`).
   - DNS: delete any `A`/`AAAA`/`CNAME` records for `www` and `@` left over from the registrar (keep `MX`/`TXT` for email). A custom domain can't be created while another record exists for that hostname.
   - The API token needs **Zone → Workers Routes: Edit** on this zone (the template's "All zones" covers it).
   - Apex → www: add a proxied `AAAA @ 100::` record and a Redirect Rule from the "Redirect from root to WWW" template (301).
   - HTTPS (**SSL/TLS → Edge Certificates**): Always Use HTTPS on, Minimum TLS 1.2, and HSTS on (max-age 12 months; include subdomains, preload and No-Sniff off). HSTS lives only here because it must cover the apex redirect, which `public/_headers` never reaches; page headers stay in `public/_headers`.

`npm run preview` builds and serves the Worker locally with `wrangler dev`. Response headers are configured in `public/_headers`.

### Publishing a section

The site goes live one section at a time. Every home section has a status in `src/config/release.ts`:

- `"preview"` (draft): shown only on PR previews into `develop` and in `npm run dev`.
- `"live"`: shown everywhere, production included.

| Where | Sections shown |
| --- | --- |
| PR preview into `develop` | all (drafts included) |
| Dev site (`develop`), PR preview into `main`, production | only `"live"` |
| `npm run dev` | all |

CI builds PR previews into `develop` with `NEXT_PUBLIC_RELEASE_STAGE=preview` and everything else with `production`. The dev site therefore shows exactly what production will after the next release, and `develop` is always safe to merge into `main`. A local `npm run build` (and `npm run preview`) defaults to `production`; set `NEXT_PUBLIC_RELEASE_STAGE=preview` to build every section.

1. Build the section on a `feat/<section>` branch with status `"preview"` → PR into `develop` → review it on the PR preview URL → merge (it stays hidden on the dev site).
2. When the copy and photos are final, open a PR that flips it to `"live"` (its preview shows it with the rest of the drafts) → merge into `develop` → check it on the dev site → PR `develop` → `main`.
3. To unpublish, flip it back to `"preview"` and release again.

Links to a section (header nav, hero project previews) and its JSON-LD disappear automatically while it's hidden.

## Tracking conversions (Google Tag Manager)

Every WhatsApp click (including middle-click) pushes this to the `dataLayer`:

```js
{ event: "whatsapp_click", cta_location: "hero" | "header" | "projects" | "final_cta" | "footer" | "floating" | "not_found" }
```

In GTM:

1. **Variable**: Data Layer Variable `cta_location`.
2. **Trigger**: Custom Event `whatsapp_click`.
3. **Tags** using that trigger: a GA4 Event (`generate_lead` or `whatsapp_click`, with a `cta_location` parameter). If you run ads, add a Google Ads Conversion and/or a Meta Pixel `Contact` event.
4. In GA4, mark the event as a **key event** (conversion).

## TODO

- Real job photos and texts for the projects section (`photos.projects` in `src/config/site.ts`, `projects` in `src/content/home.ts`) before setting it to `"live"`.
- Final copy in `src/content/home.ts` (home sections) and `src/content/common.ts` (header, footer, CTAs, 404).
- Replace `public/icon.svg` and `public/apple-touch-icon.png`.
