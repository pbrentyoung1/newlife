# Continuity site status

Updated November 29, 2026. Target launch December 2, before December 3 shutdown.

Hostinger staging upload is now online at https://reasoned-lightgray-falcon-33.hostingersite.com/ (uploaded by Brent). All 68 pages and 84 referenced assets respond successfully; preview indexing blocks and 404 behavior verified. Served HTML rewrites canonical URLs and church email addresses to the temporary hostname; verify both on the production domain before launch. See `../docs/DEPLOYMENTS.md` for artifact identity, evidence, and remaining checks. DNS cutover and production release have not been performed.

**Revised plan:** clone production remains at **www.newlifecrc.org** on Hostinger. The redesign continues independently on `main` at **www.newlifespring.org** as a protected preview. Separate worktrees now exist. Canonicals, sitemap, and hosting rules are retargeted to the old domain. Cross-domain redirects and Search Console Change of Address are deferred until the redesign launch. See `HOSTINGER_CHECKLIST.md` and `../docs/GIT_DEPLOYMENT_STRATEGY.md`. Earlier review reports describe the previous plan and are historical evidence.

Full page review completed locally: see [PAGE_REVIEW.md](PAGE_REVIEW.md) for all routes, fixes, checks, and remaining factual questions. Rebuilt shared navigation/footer, staff and council layouts, message cards, and contact/visitor pages. Fixed contrast, overlapping section shapes, responsive image grids, and template copy. Office hours confirmed Tuesday–Friday, 9 a.m.–2 p.m.; council roster/day remain provisional pending Brent's check.

Latest user direction: Brent will create the contact forms manually. Form creation and configuration are user-owned; do not create or modify additional forms. Donna at office@newlifecrc.org remains the requested recipient. Connect the finished form URLs to the website when available. Existing forms are retained for Brent to reuse or replace.

## Completed

- Isolated current-site clone on `continuity/current-site`; redesign source remains intact.
- Preserved 68 pages and 277 public assets locally. Twenty discovered asset requests failed; this is not a complete Subsplash export.
- Replaced retiring platform scripts, navigation, carousels, forms, and players with local rendering and explicit integration links/fallbacks.
- Build produces 69 HTML pages including 404. Static audit passes for local links/assets, canonical prefixes, single DOM H1, and absence of live Subsplash/SnapPages dependencies. This does not prove visual parity or live server behavior.
- Validated 72 same-domain page mappings. Only four navigation aliases generate page redirects; existing pages are served directly. `deployment/newlifecrc.htaccess` and `dist-continuity/.htaccess` normalize HTTP/apex to HTTPS/www. The obsolete cross-domain `old-domain.htaccess` was removed.
- Authenticated Hostinger; inspected existing newlifespring.org site. Cloud Startup, SSL/CDN enabled, automatic deployment off, about 87 GB disk free at inspection. Production backup/cutover not performed.
- Created Planning Center Contact New Life form 1378820 with name/email and Message. Verified public form. Donna Molegraaf, matching office@newlifecrc.org, added to notification list as explicitly requested. No test submission sent.
- Verified existing Church Center Giving page and Announcements page. Announcements currently has no published announcements.
- Verified published Church Publishing Calendar (link-only, no upcoming events). Calendar and Giving links are wired into the clone. Verified YouTube live URL resolves to New Life Spring's Advent 2 service scheduled December 6, 2026 at 10 a.m. Central; actual playback is not tested.
- Shared contact form includes inquiry topics and initially replaced five identical source forms. The page review retains it on Contact, Women, and I'm New. Connect Card 1378821 has been created with its original questions; notification setup and public verification remain deferred, and it is not linked from the clone yet.
- Corrected mobile hero, centered its actions, and retained an accessible H1 on pages whose original headings vary by breakpoint. Mobile menu and nested navigation respond to keyboard activation.
- Reviewed all 68 pages at a 390px frame width. Found and corrected a source-layout edge case where an anchor preceding the youth page's first slide hid its content. The exact browser viewport override was ineffective, so responsive review uses a real same-origin iframe with a fixed CSS width.
- Latest responsive audit: 272 page/width combinations (all 68 pages at nominal 320, 390, 800, and 1280px) passed overflow, single H1, footer, empty-heading, accessible-link-name, and loaded-image checks. Evidence is recorded in `page-review-audit.json`; `mobile-audit.json` is the earlier baseline. Expanded phone and desktop navigation were also checked. Page-specific changes and visual-review scope are documented in `PAGE_REVIEW.md`.

## Remaining before launch

- User-owned: manually create/configure forms using `form-inventory.json` as a reference. Website work: connect the final URLs in `integrations.json` when available. Existing form 1378820 is currently linked on Contact, Women, and I'm New; form 1378821 is not linked. Giving uses direct office contact and Students now leads to Youth. Anonymous prayer request behavior is also left to Brent's form setup.
- Configure/verify Church Publishing calendar and internal announcement visibility. Do not publish private announcements on the public clone.
- Verify livestream destination and current content (staff, hours, ministries).
- 2024 downloads verified locally: 12 sermons with video, audio, and artwork (3.971 GB); all 36 assets match completed-download checksums. Brent removed the duplicate folder. Six IDs match existing captured pages and six need new archive pages. See `MEDIA_2024.md` and `media-2024-manifest.json`. Other years have not been inventoried in this pass.
- Check storage/bandwidth against media size, upload recordings, verify native video seeking/range responses. No video files are currently mapped.
- Confirm council roster/day and source title conflicts recorded in `PAGE_REVIEW.md`. The missing source portrait was in the removed duplicate mobile roster; the retained roster uses available local images.
- Back up current Hostinger artifact; stage clone; validate actual HTTP status, HTTPS, redirects, forms, and playback.
- Change `launchApproved` only for production release, regenerate, build, audit, and verify robots/canonical headers after upload. Current preview is deliberately noindex/disallowed.
- Snapshot DNS; preserve email records; configure both newlifecrc.org hostnames with valid TLS, serving the clone with HTTPS/www normalization. Unknown paths return 404.
- Maintain existing Search Console verification and sitemap for newlifecrc.org. Defer cross-domain redirects and Change of Address until the redesign is complete; keep old-domain hosting then for redirects.

## Build and operations

Use Node satisfying package engines (bundled Node 24 works). `npm ci`, then `npm run continuity:build`. `npm run continuity:preview` serves the built preview locally. Original redesign build remains separate.

`npm run continuity:prepare` regenerates source from the sibling `../capture` folder and `integrations.json`; build alone uses committed generated source/assets. Keep the raw capture backup. `npm run continuity:media -- "A:/Sermon Recordings"` inventories media without modifying source files.

This temporary clone intentionally follows the old site's black/green layout instead of the redesign's design rules. Local video hosting is an explicit user-authorized exception to the redesign architecture's YouTube-first approach.

Branch `continuity/current-site` is backed up on GitHub. No production deployment, DNS update, or Search Console move is complete yet. Prepared redirect rules still require a live Apache/LiteSpeed test; local mapping validation is not a server integration test.

## YouTube connections — November 29

Connected November 29 (`cfsgwz7` → `LMVcJWU3Ync`), November 22 (`m9sc7vq` → `ZT8mUERsq5Q`, The Letters), and November 15 (`vt2xtck` → `3NHKS9ZYFYE`, What Is Truth?) in the local build. Existing sermon URLs are preserved. Each has a responsive privacy-enhanced YouTube embed and direct watch link. YouTube IDs are validated; the build audit permits only the intended embed URL format. All 69 built pages pass audit and all three mappings were checked for embed/link presence and removal of restoration notices. November 29's embedded thumbnail/player rendered in browser; full playback on all three and hosted deployment remain to be verified. This update has not yet been uploaded to Hostinger.

This implements YouTube provider selection described as pending in MEDIA_UPLOAD_STRATEGY.md; local MP4 remains the fallback provider for entries without a YouTube ID. Audio support remains pending.
`nNovember 22 correction: The Letters is explicitly standalone, excluded from series listings, and uses its original YouTube thumbnail (ZT8mUERsq5Q) stored locally at /sermon-artwork/the-letters.jpg. Homepage/archive titles and artwork and page title updated; existing sermon URL preserved. Prepared locally; requires updated Hostinger upload.

## November 30 handoff

Brent will upload recordings from his work computer. Read ../docs/HANDOFF.md for fresh-computer setup, actual deployment status, upload mappings, and remaining launch tasks. The preserved public source now lives in source-capture/ and is tracked in Git; builds no longer depend on the original sibling capture folder. Recordings, credentials, browser sessions, and build ZIPs are not transferred through Git.
