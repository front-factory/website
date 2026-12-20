# Team decisions

<!-- Shared by everyone. Written once by Brigade at install, then yours: never overwritten. -->
<!-- One line per decision: what + why. Newest at the bottom. -->
<!-- To change a decision, edit it in place (git keeps the history). -->
<!-- Keep this file under ~30 lines: move details and replaced decisions to decisions-archive.md. -->
- Tailwind v4 (`@theme` tokens) replaces Sass: utility-first, no extra CSS toolchain.
- Contact form posts to `server/api/contact.post.ts`, which sends through Resend (key in Vercel env vars); `mailto:` is kept as the error fallback.
- Logo = SVG from the design (`public/images/logo-dark.svg` dark, `public/images/logo.svg` light); the PNG `public/images/logo.png` is kept for the JSON-LD `logo` (social networks do not render SVG).
- Content lives in @nuxt/content; placeholders `[…]` stay in data (escaped `\[…\]` in Markdown) so the owner fills them without touching components.
- `experimental.sqliteConnector: 'native'` for @nuxt/content: uses `node:sqlite` (Node >= 24), no native dependency.
- `.vue` files are linted through `@front-factory/eslint-config` v4 (eslint-plugin-vue bundled, enabled automatically since `vue` is installed).
- Mockup breakpoints map to Tailwind `md` = 721px and `lg` = 1025px (exact equivalent of the mockup's max-width 720/1024); the header collapses at max-width 1200 (`nav` = 1201px), page offset and container padding stay on `lg`.
- SEO is set per page via `usePageSeo` (title, OG, Twitter, canonical from route + `SITE_URL`, optional breadcrumb); JSON-LD is injected with `useJsonLd` (global graph from `app.vue`); `og:image` is the static `public/images/og.png` (1200x630).
- The hero DevTools frame around "tiennent" is always visible on desktop (>= 1025px) and hidden below, per user decision (supersedes the hover-only brief).
- Theme = semantic CSS vars (bg, ink, accent, inv...) plus `--tint` / `--grid` (hero grid, tinted bands), switched by a `dark` class on `<html>`; system preference by default, the header toggle forces a theme and stores it in localStorage `ff-theme`; inline head script avoids the flash.
- Geist (600/700) replaces Bricolage Grotesque for headings (tracking scaled x0.9); the primary CTA follows the accent (`--cta-bg`), the orange is gone.
- Header is `fixed` (page offset 102px, 92px <= 1024px), transparent at the top, `is-scrolled` look (glass bar) as soon as scrollY > 0.
- Réalisations is hidden by the `SHOW_PROJECTS` flag in `config.ts` (pages 404, excluded from sitemap, no link) until the content is ready; otherwise it is data-driven: when the `projects` collection is empty, the home section, the "Ils m'ont fait confiance" clients logos, bento card, nav entries (header, footer, mobile menu, palette) and other `/realisations` buttons are hidden (`useNavLinks`, `useProjectsAvailable`).
- The CV is the source of truth for site wording; location facts = Nantes everywhere (user decision 2026-12-17).
- Lime accent `--lime` (#C7F36B) is the same in light and dark; the mockup's sample texts are not imported (placeholders `[…]` stay).
- The availability badge is hidden by the `SHOW_AVAILABILITY` flag in `config.ts` until the date is confirmed.
- The À propos portrait is hidden by the `SHOW_PORTRAIT` flag in `config.ts` until the photo is ready.
- Google Analytics is consent-gated (nuxt-gtag `initMode: 'manual'`, script added by `useConsent` after "Accepter"); choice in localStorage `ff-consent` with a 6-month expiry; Vercel Analytics stays ungated (cookieless).
- Stylelint with `@front-factory/stylelint-config` v3 lints CSS and Vue `<style>` (`npm run lint:css`, `lint:css:fix`): `scss/comment-no-loud` is off (`main.css` is plain CSS, `//` is invalid), Tailwind v4 at-rules pass through `scss/at-rule-no-unknown`, and `!important` in `prefers-reduced-motion`, `&` in `@utility` and `-webkit-mask-image` stay with scoped inline disables.
