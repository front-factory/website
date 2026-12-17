# Feature: Site v2 (branch feat/site-v2)

Date: 2026-12-16
Last commit: 449d896
Base branch: main

## Goal

Build frontfactory.dev (Nuxt 4, Tailwind v4, static generation) from the Claude Design mockup "Front Factory — Site".

## Steps

- [x] 1. Branch and feature file
- [x] 2. Foundation: deps, nuxt.config, main.css tokens, Sass and old logo removed, logo PNG, app.config, ESLint running
- [x] 3. Layout: AppLogo, AppHeader, AppFooter, BaseButton, MobileMenu, CommandPalette
- [x] 4. Home page and its components (home data in `app/data/home.ts`, swap to content in step 5)
- [x] 5. Content (content.config.ts, placeholders), Realisations list with filters, case study
- [x] 6. About, Contact (mailto form), Legal notice, 404
- [x] 7. SEO per page, sitemap, a11y pass
- [x] 8. Record decisions in .claude/context/decisions.md
- [x] 9. Design update, foundation: Geist, light/dark theme tokens + toggle, dark logo, fixed header
- [x] 10. Design update, page content changes from the canvas (round 2: hover lift removed, see audit "Round 2")
- [x] 11. Mockup resync 4: lime accent (`--lime`, `.ff-mark`, sticker, method pills, contact band) and "Nantes" everywhere (audit `2026-12-17-mockup-resync-4.md`)
- [x] 12. Portrait hidden on À propos behind `SHOW_PORTRAIT` in `config.ts` (single-column intro until the photo is ready)

## Decisions and open questions

- Tailwind v4 replaces Sass; contact form is a prefilled mailto; logo is SVG (light/dark), PNG kept only for og:image.
- @nuxt/content uses the native `node:sqlite` connector (`experimental.sqliteConnector: 'native'`), no better-sqlite3.
- LinkedIn / GitHub URLs are placeholders (`#`) in `app/app.config.ts`, to be provided.
- `@front-factory/eslint-config` has no Vue support: `.vue` files are not linted yet.

- `npm run generate` fails until pages `/realisations`, `/realisations/[slug]`, `/a-propos`, `/contact`, `/mentions-legales` exist (links crawled from home return 404). Passed with temporary stub pages, since removed.
- `typescript-eslint` added (parser for `.ts` files); `npx eslint .` passes. Nuxt auto-import globals used in `.ts` files are declared in `eslint.config.js`.
- Projects collection uses `prefix: '/realisations'` so content paths are the public URLs; `clients.yml` is `items: [{name}]` (root key required by the data collection schema).

## Notes

- Verify each page visually against the mockup at 1440, 768 and 390 px before calling it done.
- Step 6: `404.html` is emitted by Nuxt automatically (SPA fallback shell, same as `200.html`); `error.vue` renders client-side, so `noindex` and the title apply after hydration. About experience rows live in `content/experience.yml` (collection `experience`), other About texts in `app/data/about.ts`. Contact form is a prefilled `mailto:` (no backend).
- Step 7: per-page SEO through `app/composables/usePageSeo.ts` (title "<Page> | Front Factory", home keeps `SITE_TITLE`, canonical without trailing slash). Skip link and cyan focus ring on `.bg-ink` surfaces added. Markdown placeholders are escaped (`\[…\]`) so MDC keeps the brackets.
- Open points: dedicated 1200x630 `og:image`; LinkedIn / GitHub URLs; real content for every `[…]` placeholder; Figma SVG logo; Vue linting decision; Lighthouse run.
- Mockup fidelity audit: `.claude/context/audits/2026-12-16-mockup-fidelity.md`. All findings fixed or wontfix except H5 (deferred: object-fit contain/cover once real images exist). File status stays `open`.
