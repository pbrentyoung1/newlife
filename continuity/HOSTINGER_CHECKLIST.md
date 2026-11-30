# Hostinger clone readiness

Target: **www.newlifecrc.org**, branch **continuity/current-site**. Target cutover December 2, 2026; Subsplash shutdown December 3. The redesign stays at newlifespring.org as a protected preview.

## Prepared locally

- Shared origin configuration: `continuity/site.json` drives Astro, canonical tags, sitemap, mapping generation, and audit.
- Generated `.htaccess` redirects only HTTP/apex to HTTPS/www and four navigation aliases. It does not move visitors to newlifespring.org.
- Existing 68 routes remain directly served; missing routes use a real 404 response.
- Preview package is deliberately noindex; production indexing must be explicitly enabled at release.
- Separate worktrees, branch ownership, release procedure, and rollback ledger are documented in `docs/`.

## Before upload/cutover

1. Create/verify the Hostinger website for newlifecrc.org and its document root. Confirm both apex and www point to this site. Keep the redesign's root and deployment separate. Do not select Website Builder for this static artifact.
2. Confirm SSL for both hostnames, record the website's assigned IP/DNS instructions, and back up any existing target files.
3. Stage the preview ZIP contents, including `.htaccess`, using a preview hostname or hosts-file mapping. Do not change public DNS until the staged site works.
4. Check home/interior pages, images, canonical URLs, 404 status, query preservation, HTTP/apex redirects without loops, and supplied forms. HTTPS behavior must be tested on Hostinger/LiteSpeed, including any CDN/proxy layer; local static tests do not emulate its rewrite engine.
5. Complete priority media restoration and test seeking/range responses. Current 2024 files are verified locally but not uploaded or mapped to playable pages. Missing recordings must keep their honest restoration notice. Use local media first; replace per sermon with YouTube later.
6. Resolve council/staff content questions in `PAGE_REVIEW.md`; Brent owns manual forms. Verify calendar/announcement access.
7. For public release, set `launchApproved` true, commit/regenerate/build/audit/package, then confirm that sitemap/canonicals all use www.newlifecrc.org, robots allows crawling, and normal pages have index/follow. 404 remains noindex.
8. Snapshot DNS. Change only required website A/AAAA/CNAME records, checking for stale IPv6 records. Preserve MX, SPF, DKIM, DMARC, verification TXT, and other services. Avoid nameserver changes unless all records are preserved.
9. Verify from the public domain after DNS cutover, monitor errors, and record/tag the actual deployed commit. No Search Console Change of Address is needed for this hosting-only move. Keep existing verification and sitemap submission current.

## Deferred

No live Hostinger upload, account branch binding, DNS update, TLS validation, indexing enablement, or cross-domain redirect cutover has been performed by the local configuration work. Old ZIPs targeting newlifespring.org are obsolete and must not be deployed to the clone.
