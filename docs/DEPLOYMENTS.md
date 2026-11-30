# Deployment ledger

No production deployment has been performed in this migration project as of November 29, 2026.

## Hostinger temporary preview — November 29, 2026

Brent uploaded `newlifecrc-continuity-preview-20261129-200734.zip` to https://reasoned-lightgray-falcon-33.hostingersite.com/.

- Branch: `continuity/current-site`; artifact commit: `1743bff32780b47a2f6a336bb19f8996ecfae392`.
- ZIP SHA-256: `DEAB3EFAB4C857BAC0961B8F77A66DAB0264014AA47FBF6D59B271C7D22954FB`.
- Checked November 29, 2026 at 8:16 p.m. America/Chicago. No release tag or prior Hostinger release recorded; retain this ZIP as the staging baseline.
- All 68 page requests returned HTTP 200, each with one H1 and `noindex,nofollow`. All 84 referenced asset requests returned HTTP 200. Robots blocks indexing; sitemap retains the production origin; missing route returns 404; `/about/` returns 301 to the intended production page.
- Browser spot checks: home and Contact render with the new logo and responsive layout; the Contact link navigates successfully.
- **Launch checks outstanding:** all 68 served HTML canonicals use the temporary hostname instead of the configured production origin. The preview also substitutes the temporary hostname into office and preschool email addresses. Local built HTML contains the correct `office@newlifecrc.org` address. This is consistent with preview response rewriting, but the hosting mechanism has not been confirmed. Verify correct canonical URLs and all email links on the connected production domain before enabling indexing. Do not use preview email links.
- Sermon playback remains pending media upload/mapping. DNS and indexing settings were not changed during verification. This is a staging deployment, not production readiness approval.

Repeatable check: `node scripts/check-hostinger-preview.mjs https://reasoned-lightgray-falcon-33.hostingersite.com/`. Detailed local evidence: `../evidence/hostinger-preview-audit.json`. The check intentionally fails on canonical mismatches rather than treating temporary-domain substitutions as production-safe.

Record each verified deployment here: target hostname, branch, commit, annotated release tag, artifact filename/SHA-256, timestamp with timezone, prior release/rollback artifact, and checks performed. Never record a prepared build as deployed.
