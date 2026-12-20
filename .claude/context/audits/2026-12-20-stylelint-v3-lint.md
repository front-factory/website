# Audit: Stylelint v3 lint findings

Date: 2026-12-20
Baseline commit: fa69893
Scope: `npx stylelint "**/*.{css,scss,vue}"` after adding `stylelint` 18 + `@front-factory/stylelint-config` 3.0.0 (uncommitted in the working tree: package.json, lockfile, stylelint.config.js). Totals: 89 errors, 0 warnings, all in app/assets/css/main.css; 68 auto-fixable, 21 not.
Status: closed

## Findings

One row per rule. Count = occurrences. "Auto-fix" = tested by running `stylelint --fix` once on a copy of main.css (the real file is untouched); lines refer to the current file.

| ID | Severity | File | Problem | Status | Notes (commit / reason) |
|----|----------|------|---------|--------|-------------------------|
| S1 | low | app/assets/css/main.css (lines 6-47, 76-81) | `@stylistic/scss/color-hex-case`: 38. Auto-fix: yes | open | |
| S2 | low | app/assets/css/main.css (lines 3, 75, 87, 90, 120, 143, 152, 159, 188, 213, 230, 240, 245, 259) | `scss/comment-no-loud`: 14 (`/* */` comments). Auto-fix: no | wontfix | `//` is invalid in plain CSS (breaks the Tailwind parser): rule `scss/comment-no-loud` turned off in stylelint.config.js |
| S3 | low | app/assets/css/main.css (lines 18, 19, 25, 39, 41, 42, 48) | `color-function-alias-notation`: 7. Auto-fix: yes | open | |
| S4 | low | app/assets/css/main.css (lines 18, 19, 25, 39, 41, 42, 48) | `color-function-notation`: 7. Auto-fix: yes | fixed | Same lines as S3 |
| S5 | low | app/assets/css/main.css (lines 6, 30, 83, 93, 100) | `custom-property-empty-line-before`: 5. Auto-fix: yes | open | |
| S6 | medium | app/assets/css/main.css (lines 216, 269, 270, 271, 272) | `declaration-no-important`: 5. Auto-fix: no | wontfix | Legitimate reduced-motion overrides, kept with scoped inline disable and justification |
| S7 | low | app/assets/css/main.css (lines 6, 21, 23) | `color-hex-length`: 3. Auto-fix: yes | open | |
| S8 | low | app/assets/css/main.css (lines 145, 145, 234) | `media-feature-range-notation`: 3. Auto-fix: yes | fixed | e.g. `(min-width: 721px) and (max-width: 1024px)` becomes range syntax |
| S9 | low | app/assets/css/main.css (lines 90, 230) | `comment-empty-line-before`: 2. Auto-fix: yes | open | |
| S10 | low | app/assets/css/main.css (lines 146, 163) | `nesting-selector-no-missing-scoping-root`: 2. Auto-fix: no | wontfix | False positive in Tailwind `@utility`, scoped inline disable with justification |
| S11 | low | app/assets/css/main.css (line 164) | `@stylistic/scss/string-quotes`: 1. Auto-fix: yes | open | |
| S12 | low | app/assets/css/main.css (line 173) | `property-no-vendor-prefix`: 1 (`-webkit-mask-image`). Auto-fix: yes | fixed | Prefix kept (no browserslist; restored) with inline disable; compiled CSS identical |
| S13 | low | app/assets/css/main.css (line 104) | `value-keyword-case`: 1. Auto-fix: yes | open | |

## Notes

- Totals: 89 errors, 0 warnings, 1 file. Auto-fixable: 68. Not auto-fixable: 21 = 14 `scss/comment-no-loud` (S2) + 5 `declaration-no-important` (S6) + 2 `nesting-selector-no-missing-scoping-root` (S10).
- Auto-fix was tested on a copy in the scratchpad with the project config; the remaining errors after one pass were exactly S2, S6 and S10.
- `stylelint.config.js` already adds an override, not a finding: `scss/at-rule-no-unknown` ignores the Tailwind v4 at-rules (`theme`, `utility`, `custom-variant`, `variant`, `apply`, `source`, `plugin`, `config`, `reference`). Without it every `@utility` / `@theme` would be reported.
- Resolution: all rows closed; compiled CSS identical before/after (same hash and size). Original plan:
  1. Commit the install on its own: `build(deps-dev): add stylelint with front-factory config v3` (package.json, lockfile, stylelint.config.js).
  2. Run `stylelint --fix` once, in a dedicated commit: `style: apply stylelint-config v3 auto-fixes`. Review S12 (vendor prefix) in the diff.
  3. Handle the rest by hand, in a separate commit: S2 (convert loud comments), S6 (check the 5 `!important` are legitimate reduced-motion overrides, then disable inline or in config), S10 (likely disable for `@utility` nesting).
