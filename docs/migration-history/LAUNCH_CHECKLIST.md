# New Life implementation and launch checklist

> **Plan update — November 29, 2026:** The clone will launch on Hostinger at **www.newlifecrc.org**, preserving its URLs. The redesign remains on **www.newlifespring.org** as a protected preview. Domain migration, cross-domain redirects, and Search Console Change of Address are deferred until the redesign is finished. The implementation authority is [Git/deployment strategy](site/docs/GIT_DEPLOYMENT_STRATEGY.md) and [Hostinger checklist](site/continuity/HOSTINGER_CHECKLIST.md). Any immediate move to newlifespring.org described below is superseded.

Target production date: December 2, 2026. Old service ends December 3; exact shutdown time is pending. Check boxes represent uncompleted work, not verified results.

## Access and preservation

- [ ] Confirm shutdown time, network share path, hosting target, and media volume.
- [ ] Inspect repository status, deployment wiring, remaining project instructions, and current revision.
- [ ] Record redesign revision and create isolated continuity branch/checkout.
- [ ] Capture complete route inventory, including deep media and document links.
- [ ] Capture desktop/mobile page screenshots and navigation states.
- [ ] Preserve content, required images, backgrounds, logos, fonts, and documents.
- [ ] Inventory originals and metadata on network share without altering them.
- [ ] Verify backups and record missing/corrupt assets.

## Implementation

- [ ] Implement old-site header, mobile navigation, footer, and page layout.
- [ ] Build every inventoried page and preserve old URL paths.
- [ ] Reconcile hours, leadership, event dates, and accidental placeholders.
- [ ] Host all required visual assets independently of the old platform.
- [ ] Implement media catalog, series, recording pages, and latest-recording selection.
- [ ] Prepare and verify web-compatible media files and posters.
- [ ] Select media hosting using measured capacity and upload time.
- [ ] Transfer and reconcile the media manifest against deployed objects.
- [ ] Replace giving, forms, events, livestream, and app promotion as required.
- [ ] Reproduce every inventoried form in Planning Center; record published URLs, field mapping, staff routing, and confirmations.
- [ ] Configure Church Publishing calendar and internal announcement destinations, editors, and audience settings.
- [ ] Record intentional differences from the source and any deferred archive entries.

## Preview acceptance

- [ ] Build succeeds using the repository's supported Node/package-manager setup and lockfile.
- [ ] Run applicable existing checks and git diff --check; document any brand-audit adjustments required by the intentional legacy layout.
- [ ] Every intended route loads directly and after refresh; unknown routes return a real 404.
- [ ] All internal links and assets resolve; no empty, placeholder, or dead primary actions remain.
- [ ] Desktop and mobile pages match the source's important composition and content.
- [ ] Navigation works with touch and keyboard, visible focus, Escape, and sensible focus order.
- [ ] Test representative 390px and desktop widths, text zoom, headings, image alternatives, and reduced motion.
- [ ] Block Subsplash and SnapPages/CDN requests during QA; essential pages, imagery, media, and actions still work.
- [ ] Check browser network/console errors and mixed content.
- [ ] Verify giving goes to the approved church destination without submitting a donation.
- [ ] Coordinate tests for each Planning Center form with the owner; verify staff routing and success/failure behavior.
- [ ] Check public calendar and visitor forms while signed out; verify internal announcement access with the intended audience.
- [ ] Confirm livestream destination and useful offline state; recordings are not presented as live broadcasts.
- [ ] Verify media URLs, byte-range seeking, duration, posters, mobile playback, and available captions.
- [ ] Confirm new site's source and archive do not expose private share paths or administrative exports.
- [ ] Owner reviews factual corrections, visual fidelity, and any emergency fallback scope.

## Launch readiness

- [ ] Record deployment branch, commit, build artifact, build procedure, and hosting target.
- [ ] Retain a tested last-known-good artifact and minimal static continuity fallback.
- [ ] Verify redesign pushes cannot overwrite continuity production.
- [ ] Record existing web DNS and mail records for both domains.
- [ ] Confirm email hosting survives the canceled service.
- [ ] Select canonical hostname and provision all necessary HTTPS certificates.
- [ ] Prepare path-preserving old-domain redirects, apex/www normalization, and route-specific exceptions.
- [ ] Complete and test the mapping in REDIRECT_STRATEGY.md; verify Search Console ownership and preserve verification.
- [ ] Review DNS TTL early enough to be useful; changes do not invalidate already cached records immediately.
- [ ] Confirm production sitemap/canonicals and remove production-only prelaunch noindex blocks.
- [ ] Keep redesign and staging environments excluded from indexing.

## Cutover sequence

1. Publish the verified continuity artifact and media to the selected production target.
2. Verify origin/preview health and representative pages before changing DNS.
3. Apply only required web DNS records; preserve mail and other service records.
4. Route old domain traffic to the independent redirect host with valid TLS.
5. Verify apex and www for both domains, HTTPS, redirects, important deep links, and canonical destination.
6. Verify from a second network/resolver, allowing for prior DNS cache lifetimes.
7. Repeat home, contact, giving, recent video, archive, and mobile smoke checks on the public hostname.
8. After redirect checks pass, submit applicable Search Console Change of Address requests and the new sitemap.
9. Record launch timestamp, actual commit/artifact, DNS changes, and remaining work.

## Recovery and follow through

- [ ] For production failure, redeploy the verified artifact or minimal continuity page on the independent host.
- [ ] Restore DNS only to a known working destination; do not depend on the retired service after December 3.
- [ ] Keep recent media, service/location details, and working contact/giving paths available during recovery.
- [ ] Check immediately after cutover, later that day, and on December 3; inspect errors and failed requests where logs exist.
- [ ] Reconcile remaining archive entries until the entire available library is restored.
- [ ] Document how to publish a new recording, update events, change contact details, and redeploy.
- [ ] Document Planning Center form/calendar/announcement maintenance and assign ongoing redirect ownership.
- [ ] Check search migration daily during launch week, then weekly for the first month; investigate missing destinations and indexing errors.
- [ ] Transfer verified content and media mappings into the redesign through reviewed changes.

Launch is acceptable when every essential visitor journey works without the retiring platform and all intended public pages are available. Full project completion additionally requires reconciled media restoration, documented exceptions, and a working maintenance process.
