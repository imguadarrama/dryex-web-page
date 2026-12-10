# Dryex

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

## Deploy to Cloudflare Pages

1. Push the repo to GitHub. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Framework preset: **None**. Build command: `npm run build`. Output directory: `out`.
3. Environment variables, set for **both Production and Preview**: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_GTM_ID`.
4. Once you buy the domain, add it under **Custom domains** and update `NEXT_PUBLIC_SITE_URL`.

Response headers are configured in `public/_headers`.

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

- Real data in `src/config/site.ts` (city, service area, email) and the WhatsApp number.
- Final copy in `src/content/home.ts` (home sections) and `src/content/common.ts` (header, footer, CTAs, 404).
- Replace `public/og-image.png`, `public/icon.svg` and `public/apple-touch-icon.png`.
