# Audit: mockup resync (website vs updated design artifact)

Date: 2026-12-16
Baseline commit: e8ff049
Scope: re-comparison of the website with the updated design artifact (version 1797453983-abc0, updated 2026-12-16 20:46 UTC). Logo, computed years figure and data-driven hiding of Réalisations are excluded (handled separately).
Status: closed

## Findings

| ID | Severity | File | Problem | Status | Notes (commit / reason) |
|----|----------|------|---------|--------|-------------------------|
| N1 | medium | `app/components/AppFooter.vue` | Footer responsive missing. Mockup <=720px: `.ff-ft` becomes `flex-direction:column; align-items:flex-start`; `.ff-fnav` becomes `display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 24px; width:100%` and each link `display:flex; align-items:center; min-height:44px`. Mockup <=1024px: `.ff-fb` (© row + mentions/socials) becomes `flex-direction:column-reverse; align-items:flex-start; gap:12px`. Code has none of these: both rows stay `flex flex-wrap items-center justify-between`, nav keeps `flex-wrap gap-8`, no 44px touch target. | fixed | `max-md:` (below 721px) on rows, nav and links; `max-lg:` (below 1025px) on the bottom row; verified in generated HTML and CSS, not in a browser |
| N2 | low | `app/pages/index.vue` (~l.61) | Bento "ans de front-end": mockup uses a normal hyphen (U+002D), code uses `front&#8209;end` (U+2011). | wontfix | Non-breaking hyphen (U+2011) kept on purpose, it prevents an ugly line break in `front-end`; visually identical; used in the mockup's own headings. Pending user confirmation |
| N3 | low | `app/pages/a-propos.vue` (~l.25), `content/experience.yml` (~l.3) | Same hyphen difference in "Développeur front-end senior depuis plus de 14 ans", "le front-end au sens large", "Développeur front-end freelance": mockup U+002D, code U+2011. | wontfix | Non-breaking hyphen (U+2011) kept on purpose, it prevents an ugly line break in `front-end`; visually identical; used in the mockup's own headings. Pending user confirmation |
| N4 | low | `app/pages/a-propos.vue` (l.37), `app/error.vue` (l.29) | Missing space in `to="/realisations"variant="outline"` (code defect, no visual difference). | fixed | Space added in both files |
