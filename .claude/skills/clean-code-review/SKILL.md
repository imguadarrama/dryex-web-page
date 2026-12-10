---
name: clean-code-review
description: Review this landing page's code for DRY and SOLID issues and for the project rules in CLAUDE.md. Use when asked to "review for DRY/SOLID", "is this clean", "check my PR", or before merging a branch.
---

# Clean code review (Dryex landing page)

Goal: a codebase that is easy to maintain. Scalability is NOT a goal; it's a single landing page. Prefer deleting duplication over adding abstraction.

## 1. Scope
- No argument: review `git diff main...HEAD` (read the full changed files, not just hunks).
- Argument given: review those files or that path.
- Always read the files a change touches indirectly (shared `ui/` components, `content/`, `globals.css`) before calling something duplicated.

## 2. DRY
- Same JSX block in 2+ sections → a component in `src/components/ui/` (see `Grid`, `ItemText`, `CardGrid`).
- Same CSS rules in 2+ modules → move them to the shared component's module, or a token in `src/styles/globals.css`.
- Literal value that already exists elsewhere → reference the source:
  - colors, sizes, spacing → tokens in `globals.css` (no raw `#hex`/`rgb()` outside it; dark variants via `[data-tone="dark"]`)
  - business data (name, URL, phone, address, assets) → `siteConfig` in `src/config/site.ts`
  - section ids / anchors → the `SectionHeading.id` in `src/content/home.ts`
- Joining class names → `cx()` from `src/lib/cx.ts`, never template strings or ad-hoc `filter(Boolean)`.

## 3. SOLID, adapted to React + CSS Modules
- **S**ingle responsibility: one job per component and per content file. Site-wide copy (header, footer, CTAs, 404) in `src/content/common.ts`; page copy in `src/content/<page>.ts`.
- **O**pen/closed: new looks come from props, tokens or `data-tone`, not per-use CSS overrides of another component's internals.
- **L**iskov: wrappers (`TrackedLink`, `WhatsAppLink`, `buttonClassName`) must keep normal anchor behavior: href, target, keyboard, aria.
- **I**nterface segregation: narrow prop and content types. No optional fields a consumer never uses (e.g. `TitledItem` vs `Feature`), no unused props "just in case".
- **D**ependency inversion: components read data from `content/` and `config/`; they never hard-code copy, business data or analytics tags.

## 4. Project rules (CLAUDE.md)
Flag any violation:
- Static export only: no API routes, Server Actions, `cookies()`, ISR, config redirects/headers, `next/image` optimization.
- Mobile first: base CSS for phones, `min-width` queries only (48em, 64em). Touch targets ≥ `--tap-target`.
- Server Components by default; client code only in small islands.
- All UI text in Spanish (es-MX), only in `src/content/`.
- Every WhatsApp CTA uses `WhatsAppLink` with a `CtaLocation`; new events in `AnalyticsEvents` (`src/lib/analytics.ts`), and the README's GTM list matches `CtaLocation`.
- Sections via `Section` (one `<h1>` per page); metadata via `buildPageMetadata()`, JSON-LD via `<JsonLd>`.
- New routes added to `routes` in `src/app/sitemap.ts`.

## 5. Over-engineering guard
- Flag an extraction only if it removes real duplication (2+ uses today) or a real coupling.
- Don't propose generic layers, config systems or "future" props.
- List what you considered and skipped, each with a one-line reason.

## 6. Verify
Run `npm run lint` and `npm run typecheck` and report their result.

## 7. Output
Group findings under **DRY**, **SOLID**, **Project rules**, **Docs**. For each: `file:line`, the problem in one sentence, and the proposed fix. End with the skipped candidates. Ask before editing anything.
