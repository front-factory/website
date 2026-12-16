# Audit: mockup fidelity (site v2 vs Claude Design canvas)

Date: 2026-12-16
Baseline commit: 449d896 (the working tree contains the uncommitted work of branch `feat/site-v2` on top of this commit)
Scope: `app/pages/**`, `app/components/**`, `app/layouts/default.vue`, `app/error.vue`, `app/data/*.ts`, `app/assets/css/main.css`, `content/**`, `app/app.config.ts` compared with the mockup files `SiteCyanOrange`, `Realisations`, `EtudeDeCas`, `APropos`, `Contact`, `MentionsLegales`, `Page404`, `Menus` (propositions 02 and 03). Tablet/mobile = the mockup `<style>` media queries (`ff-ins`, `ff-g`, `ff-hd`, `ff-nav`, `ff-mb`, `px`, `ff-bento`, `ff-side`, `ff-g5`, `ff-g2`, `ff-band`, `ff-hero2`, `ff-arr`): all of them have an equivalent in the implementation (breakpoints 721/1025, `grid-odd-full`, `container-site`, `md:`/`lg:` grids). Source-only audit, nothing was rendered in a browser.
Status: open

Not findings: all visible keyboard-shortcut displays (header keycaps, Esc keycap, "↑↓ naviguer · ↵ ouvrir" hint, "Aller à… ⌘K" trigger) were removed on purpose (user decision), see W1.

## Findings

| ID | Severity | File | Problem | Status | Notes (commit / reason) |
|----|----------|------|---------|--------|-------------------------|
| **Home** | | | | | |
| H1 | high | `app/pages/index.vue`, `app/components/ContactBand.vue` | Mockup sections carry `id="offre"`, `id="realisations"`, `id="methode"`, `id="contact"`. Implementation has only `aria-labelledby` and `*-title` ids: the four anchors do not exist (`/#offre`... lead nowhere). Sticky header would also need a scroll offset if the anchors are added. | fixed | |
| H2 | high | `app/pages/index.vue` (bento) | Mockup applies `ff-card` (transition transform .25s, hover translateY(-4px)) to all three bento cards. Implementation lifts only the "Réalisations" link card; the cyan "Expérience" card and the grey "Cœur de stack" card have no hover lift. | fixed | |
| H3 | high | `app/components/FeatureCard.vue`, `app/pages/index.vue` | Mockup offer cards (Offre section, 3 cards) have `ff-card` (hover lift -4px). Implementation `FeatureCard` has no hover/transition. Note: in `APropos` the mockup principle cards have NO `ff-card`, so the lift must be home-only (prop or wrapper class). | fixed | `home` prop on FeatureCard |
| H4 | medium | `app/components/HeroAccent.vue` | Mockup renders the DevTools inspector frame permanently on desktop (`showInspector` defaults to true, so `.ff-ins.on` is opacity 1; hover rule only matters when the prop is off). Implementation shows it on hover only (`opacity-0` + `lg:group-hover`). Plan says "hover only", so confirm which behaviour the user wants. Visible frame is likely one of the "missing" things on the desktop artboard. | fixed | user decision: permanent display, supersedes brief |
| H5 | low | `app/components/ProjectCard.vue`, `app/components/MediaSlot.vue`, `ClientLogos.vue` | Mockup slots are `data-picture-slot="contain"` (project captures, client logos, case-study visuals) and `cover` (portrait). `MediaSlot` always uses `object-cover`; once real images are added project captures and logos will be cropped instead of contained. Client logos have no image support at all (text only). | deferred | object-fit (contain vs cover) to decide once real images exist |
| **Global (header / footer / tokens)** | | | | | |
| G1 | medium | `app/assets/css/main.css` (`label-mono`) | Mockup mono labels are 12px at every width except the section/hero labels (13px). `label-mono` is 12px below 721px and 13px from 721px up, so elements specified at 12px in the mockup become 13px on tablet/desktop: bento labels (Réalisations, Expérience, Cœur de stack), `FeatureCard` footer, `ProjectCard` type · year, case-study meta `dt`, A propos stack-group labels and experience years, Contact `dl` `dt` and "Email" label, "Projet suivant", MobileMenu labels/numbers. | fixed | `label-mono` fixed 12px |
| G2 | low | `app/assets/css/main.css` (`label-mono`) | Inverse of G1: elements specified at 13px in the mockup (hero tag line, section labels "01 — Offre", "Ils m'ont fait confiance", contact band label, page eyebrow labels, back link, case type) are 12px below 721px. | fixed | new `label-mono-lg` 13px |
| G3 | low | `app/components/BaseButton.vue`, `app/components/AppHeader.vue` | Header "Menu" button: mockup padding `0 18px`, implementation reuses `md` size (`px-5` = 20px). Email button (20px) matches. | fixed | BaseButton `sm` size |
| G4 | low | `app/composables/usePageSeo.ts`, `app/error.vue` | Mockup titles are "Front Factory — Mentions légales", "Front Factory — Page introuvable"; implementation uses "Mentions légales \| Front Factory". Home title is the existing SITE_TITLE (mockup title is just the design file name). | wontfix | `<title>` "X \| Front Factory" kept for SEO; mockup titles belong to the canvas |
| G5 | low | `app/app.config.ts` | Footer / contact socials are `#` (mockup `#linkedin`, `#github`). Placeholder either way, links to be provided. | fixed | |
| G6 | low | repo root | Untracked `hdr.png` and `pal.png` at the project root (screenshots) should not be committed. | fixed | Screenshots deleted |
| W1 | low | header, `CommandPalette.vue` | Mockup shows ⌘ K keycaps in the header search button, "Esc" keycap, "↑↓ naviguer · ↵ ouvrir" footer, "Aller à…" trigger, aria-label "Rechercher (⌘K)". Removed in implementation. | wontfix (user decision) | |
| **Réalisations** | | | | | |
| R1 | low | `app/pages/realisations/index.vue` | No finding beyond G1/G2: structure, texts, filters (4 chips, active ink / inactive surface, 44px, `px-[18px]`), 2-column grid (gap 56/24, stays 2 columns until 720px), 16/10 media radius 20, chips and band all match. | wontfix (info) | Informational |
| **Étude de cas** | | | | | |
| C1 | medium | `app/pages/realisations/[slug].vue` | "Projet suivant" title: mockup fixed 36px (`font-size: 36px`, 700, -0.03em); implementation `clamp(26px,3vw,36px)`, so below 1200px it is smaller than the mockup. | fixed | |
| C2 | low | `app/pages/realisations/[slug].vue` | "Projet suivant" card padding is 40px at all widths in the mockup; implementation uses `p-6` (24px) below 721px. | fixed | |
| C3 | low | `app/pages/realisations/[slug].vue` | Arrow icon in the cyan circle: mockup 20px, implementation 24px. | fixed | |
| C4 | low | `[slug].vue`, `content/projects/*.md` | Placeholder texts differ from the mockup: lead sentence mockup "[Le projet en une phrase : pour qui, quoi, et le résultat obtenu.]" (implementation shows the card summary "[Contexte, rôle et résultat en une phrase.]"); Stack value mockup "[Technologies]" (implementation "[Techno], [Techno], [Techno]"). | fixed | `lead` schema default + `stackText` in content |
| **À propos** | | | | | |
| A1 | medium | `app/data/about.ts` | Principle card 2 "Le design au service du produit": mockup icon is the 4-diamond glyph of `tabler:components` (same as the home "Design systems" card); implementation uses `tabler:diamonds`, a different icon. | fixed | |
| A2 | medium | `app/components/FeatureCard.vue` | Card title size: mockup A propos principle cards use 24px / line-height 1.2; home offer cards use 26px / 1.15. `FeatureCard` hard-codes 26px / 1.15, so A propos titles are too large. | fixed | `home` prop keeps 26px/1.15 |
| A3 | medium | `app/pages/a-propos.vue` | Experience rows: when stacked (≤1024px) mockup keeps `gap: 24px` between year, role and company; implementation uses `gap-y-2` (8px). | fixed | |
| **Contact** | | | | | |
| K1 | medium | `app/pages/contact.vue` | Two-column wrapper: mockup keeps `gap: 64px` when it collapses to one column (≤1024px); implementation is `gap-10` (40px) stacked, 64px only at ≥1025px. | fixed | |
| K2 | low | `app/pages/contact.vue` | Form card padding: mockup 40px at all widths; implementation 24px below 721px. | fixed | |
| K3 | low | `app/pages/contact.vue` | Arrow icon in the orange circle: mockup 20px, implementation 24px. | fixed | |
| **Menu plein écran (proposition 02)** | | | | | |
| M1 | low | `app/components/MobileMenu.vue` | Top-left mono label: mockup "Menu ouvert", implementation "Menu". | fixed | |
| M2 | low | `app/components/MobileMenu.vue` | Link size: mockup fixed 64px; implementation `clamp(40px,10vw,64px)` (deliberate mobile adaptation; mockup also keeps the 2fr/1fr columns at 390px while implementation stacks below 721px). | wontfix | Responsive adaptation of the big menu links is intentional |
| **Mentions légales / 404 / Palette** | | | | | |
| L1 | low | `app/pages/mentions-legales.vue` | All texts, spacing (gap 40, section border-top, pt 28, h2 26px, p 17px) match. Cannot confirm from source that Nuxt Content does not auto-link `contact@frontfactory.dev` (mockup is plain text). | wontfix | Generated HTML shows an auto mailto link; harmless |

## Round 2 (canvas update)

Scope: every page of the updated canvas (`SiteCyanOrange`, `Realisations`, `EtudeDeCas`, `APropos`, `Contact`, `MentionsLegales`, `Page404`, `Menus`, `HeaderAuScroll`) compared again with the implementation, source only (nothing rendered). Tablet, mobile and dark artboards reuse the desktop files, so only the desktop sources plus their `<style>` media queries were compared. Texts, order, sizes, paddings, gaps, radii, icons, breakpoints (`ff-g`, `ff-bento`, `ff-side`, `ff-g2`, `ff-g5`, `ff-hero2`, `ff-arr`, `ff-band`) and dark tokens match, except for the rows below.

| ID | Severity | File | Problem | Status | Notes (commit / reason) |
|----|----------|------|---------|--------|-------------------------|
| R2-01 | medium | `app/pages/index.vue` (bento) | The updated canvas no longer defines the `.ff-card` rule in any file (no transition, no `translateY(-4px)` hover). The three bento cards still lifted on hover. | fixed | Hover lift removed |
| R2-02 | medium | `app/components/FeatureCard.vue`, `app/pages/index.vue` | Same for the home offer cards (`ff-card` without CSS). `home` prop now only drives the 26px title. | fixed | Hover lift removed |
| R2-03 | medium | `app/components/ProjectCard.vue` | Same for project cards (home and list): the link has no hover effect in the canvas (`color: inherit`, no lift). | fixed | Hover lift removed |
| R2-04 | low | `app/pages/contact.vue`, `app/pages/realisations/[slug].vue` | Same for the dark Email card (Contact) and the "Projet suivant" card (case study). | fixed | Hover lift removed |
| R2-05 | low | `app/pages/index.vue` (cyan bento card) | Canvas colours "ans de front-end" with `var(--ink)`: in dark mode this is light grey on cyan (about 2:1). Implementation keeps navy on both themes. | wontfix | Contrast: deliberate deviation, text stays readable in dark |
| R2-06 | low | `app/components/HeroAccent.vue` | Canvas tag text is the example `span.accent · 412 × 108`; implementation shows the real measured size. | wontfix (user decision) | Previous decision kept |
| R2-07 | low | all pages | Dark artboards are 44 / 84 / 80 / 25 / 23 / 40 / 41 px taller than the light ones. The dark markup is identical (only CSS variables and the logo image change), so the source shows no layout difference. | deferred | To check visually (likely font load timing in the canvas screenshots) |
| R2-08 | low | Contact, Mentions, 404, Réalisations, Étude de cas, À propos, Menus, Header | Re-read in full: no other difference (Contact has no contact band, 404 and legal unchanged, filters, form, experience rows, principle cards, stack groups, menu panel identical). | wontfix (info) | Informational |
