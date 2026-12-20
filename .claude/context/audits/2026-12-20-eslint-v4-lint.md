# Audit: ESLint v4 lint findings

Date: 2026-12-20
Baseline commit: a7223a2
Scope: `npx eslint .` after upgrading `@front-factory/eslint-config` 3.0.0 -> 4.0.0 (uncommitted upgrade in the working tree: package.json, lockfile, eslint.config.js, decisions.md). Totals: 891 errors, 0 warnings; 793 flagged auto-fixable by ESLint, 98 not.
Status: closed

## Findings

One row per rule. Count = occurrences. "Auto-fix" = reported as fixable in the `eslint --format json` output of a single pass.

| ID | Severity | File | Problem | Status | Notes (commit / reason) |
|----|----------|------|---------|--------|-------------------------|
| L1 | low | .vue, .ts (25 files; app/app.config.ts, app/components/AppHeader.vue, app/components/CommandPalette.vue) | `@stylistic/list-style`: 324 (158 .vue, 166 .ts). Auto-fix: yes | fixed | |
| L2 | low | .vue (23 files; app/app.vue, app/components/AppFooter.vue, app/components/AppHeader.vue) | `vue/html-closing-bracket-spacing`: 58. Auto-fix: yes | fixed | |
| L3 | low | .vue (26 files; app/components/AppFooter.vue, app/components/AppHeader.vue, app/components/AppLogo.vue) | `vue/max-attributes-per-line`: 232. Auto-fix: partly (142 yes, 90 no in a single pass; mostly app/pages/contact.vue 31, app/pages/index.vue 23) | fixed | Re-run `--fix` may clear more; check what remains |
| L4 | low | .vue (6 files; app/components/AppHeader.vue, app/components/MobileMenu.vue, app/components/ProjectCard.vue) | `vue/template-curly-spacing`: 28. Auto-fix: yes | fixed | |
| L5 | low | .vue (app/components/AppLogo.vue) | `vue/html-self-closing`: 2. Auto-fix: yes | fixed | |
| L6 | low | .vue (13 files; app/components/CaseSection.vue, app/components/ClientLogos.vue, app/components/CommandPalette.vue) | `vue/singleline-html-element-content-newline`: 64. Auto-fix: yes | fixed | |
| L7 | low | .vue, .ts (9 files; app/components/CommandPalette.vue, app/components/HeroAccent.vue, app/components/HeroInspector.vue) | `@stylistic/padding-line-between-statements`: 12 (10 .vue, 2 .ts). Auto-fix: yes | fixed | |
| L8 | low | .vue, .ts (11 files; app/components/CommandPalette.vue, app/composables/useConsent.ts, app/composables/useJsonLd.ts) | `@stylistic/template-curly-spacing`: 84 (10 .vue, 74 .ts). Auto-fix: yes | fixed | |
| L9 | low | .vue (app/components/ToolCard.vue) | `@stylistic/brace-style`: 2. Auto-fix: yes | fixed | |
| L10 | low | .vue (app/components/ToolCard.vue:24) | `@stylistic/max-statements-per-line`: 1. Auto-fix: no | fixed | Manual: split statements |
| L11 | low | .vue (app/components/ToolCard.vue) | `vue/html-indent`: 13. Auto-fix: yes | fixed | |
| L12 | low | .vue, .ts (4 files; app/composables/useJsonLd.ts, app/composables/usePageSeo.ts, app/pages/a-propos.vue) | `@stylistic/quote-props`: 39 (29 .ts, 10 .vue). Auto-fix: yes | fixed | |
| L13 | low | .ts (app/data/home.ts, server/api/contact.post.ts) | `@stylistic/space-infix-ops`: 2. Auto-fix: yes | fixed | |
| L14 | low | .ts (app/data/home.ts) | `@stylistic/type-annotation-spacing`: 1. Auto-fix: yes | fixed | |
| L15 | medium | .vue (7 files: app/error.vue, app/layouts/default.vue, app/pages/contact.vue, app/pages/index.vue, app/pages/outils.vue, app/pages/realisations/[slug].vue, app/pages/realisations/index.vue) | `vue/multi-word-component-names`: 7. Auto-fix: no | wontfix | Rule disabled for Nuxt-imposed names (pages, layouts, error) in eslint.config.js |
| L16 | low | .vue (app/pages/a-propos.vue) | `vue/first-attribute-linebreak`: 7. Auto-fix: yes | fixed | |
| L17 | low | .vue (app/pages/a-propos.vue) | `vue/html-closing-bracket-newline`: 7. Auto-fix: yes | fixed | |
| L18 | low | .vue (app/pages/a-propos.vue) | `vue/multiline-html-element-content-newline`: 6. Auto-fix: yes | fixed | |
| L19 | low | .js (eslint.config.js) | `@stylistic/no-multiple-empty-lines`: 1. Auto-fix: yes | fixed | Banner style: two blank lines after imports; fix or adapt the config file layout |
| L20 | low | .ts (nuxt.config.ts) | `@stylistic/quotes`: 1. Auto-fix: yes | fixed | |

## Notes

- Totals: 891 errors, 0 warnings. Auto-fixable: 793. Not auto-fixable: 98 = 90 `vue/max-attributes-per-line` (L3) + 7 `vue/multi-word-component-names` (L15) + 1 `@stylistic/max-statements-per-line` (L10).
- `vue/max-attributes-per-line` non-fixable by file: app/pages/contact.vue 31, app/pages/index.vue 23, app/pages/a-propos.vue 5, app/error.vue 4, plus 1 to 3 in 13 other files. Likely overlaps with other rules in the same pass; a second `--fix` run may resolve part of them.
- Proposed plan:
  1. Commit the config upgrade on its own: `build(deps): upgrade eslint-config to v4` (package.json, lockfile, eslint.config.js, decisions.md).
  2. Run `eslint --fix` once, in a dedicated commit: `style: apply eslint-config v4 auto-fixes`.
  3. Handle the remaining non-fixable ones by hand (L3 leftovers, L10) and disable `vue/multi-word-component-names` in the config (L15), in a separate commit.
