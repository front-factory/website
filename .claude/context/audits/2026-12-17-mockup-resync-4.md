# Audit: mockup resync 4 (website vs updated design artifact)

Date: 2026-12-17
Baseline commit: e335e9e
Scope: re-comparison of the website with the updated design artifact (version 1797542133-7e5c; previous audited version 1797456907-5d78). Design only: the sample texts of the mockup are not imported (user decision). Also covers the location decision (Nantes everywhere).
Status: closed

Limits of this audit: source-only comparison unless stated otherwise in the notes.

## Findings

| ID | Severity | File | Problem | Status | Notes (commit / reason) |
|----|----------|------|---------|--------|-------------------------|
| R4-1 | medium | `app/assets/css/main.css` | New accent token `--lime: #C7F36B` (`--color-lime`), same value in light and dark (the mockup does not redefine it). | fixed | Fixed; build passes, not checked in a browser |
| R4-2 | medium | `app/components/SectionHeader.vue`, `app/assets/css/main.css`, `app/pages/index.vue` | `.ff-mark` highlight on one word of the section titles ("équipes", "surprise"): lime band in light, lime text in dark, scroll animation (light only), disabled with reduced motion. | fixed | Fixed; build passes, not checked in a browser |
| R4-3 | low | `app/pages/index.vue` | Hero sticker `<NuxtPage />` background is lime instead of cyan. | fixed | Fixed; build passes, not checked in a browser |
| R4-4 | low | `app/pages/index.vue` | Méthode: top rule `border-ink` (was accent), numerals as lime pills (40px, navy text). | fixed | Fixed; build passes, not checked in a browser |
| R4-5 | low | `app/components/ContactBand.vue` | "tête" in lime in the contact band. | fixed | Fixed; build passes, not checked in a browser |
| R4-6 | medium | `AppFooter.vue`, `a-propos.vue`, `contact.vue`, `content/experience.yml`, `content/legal.md`, `decisions.md` | User decision: "Nantes" everywhere instead of Saint-Sébastien-sur-Loire (supersedes the earlier decision in `decisions.md`). | fixed | Fixed; build passes, not checked in a browser |

## Notes (not findings)

- Already in code: hero grid radial mask (e335e9e), nav hover `--line` (f111db9).
- Not taken on purpose (user decision "design only"): mockup sample texts (À propos intro and career, legal notice address/SIRET/host/cookies/retention, project cards).
- Lime project thumbnail background belongs to Réalisations, hidden by `SHOW_PROJECTS`.
- `canvas.json`: only positions/heights.
- iRaiser line in `content/experience.yml` keeps its Saint-Sébastien-sur-Loire location (past employer): left for the user to decide.
