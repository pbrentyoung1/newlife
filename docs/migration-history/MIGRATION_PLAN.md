# New Life temporary website migration plan

> **Plan update — November 29, 2026:** The clone will launch on Hostinger at **www.newlifecrc.org**, preserving its URLs. The redesign remains on **www.newlifespring.org** as a protected preview. Domain migration, cross-domain redirects, and Search Console Change of Address are deferred until the redesign is finished. The implementation authority is [Git/deployment strategy](site/docs/GIT_DEPLOYMENT_STRATEGY.md) and [Hostinger checklist](site/continuity/HOSTINGER_CHECKLIST.md). Any immediate move to newlifespring.org described below is superseded.

## Outcome and boundaries

Publish a recognizable, responsive clone of www.newlifecrc.org on Hostinger at www.newlifecrc.org before the December 3, 2026 shutdown. Preserve navigation, content, imagery, and important URLs while replacing services that depend on Subsplash or SnapPages. Keep the redesign available for continued work and a separate later launch.

This is a continuity project. Reuse the current site's appearance and information architecture; do not introduce the redesign's new visual identity during this migration. Correct verified errors, remove accidental placeholder copy, and replace unavailable interactions with working alternatives. Record these intentional differences for review.

The target includes all discovered public pages and the downloaded sermon library. A complete archive is the intended outcome. If bandwidth or missing metadata prevents completing it before cutover, launch the essential site and verified recent media first, clearly identify unavailable archive entries, and track the remaining library as unfinished work. This contingency is not a declaration that the full clone is complete.

## Repository findings and recommended implementation

The [repository README](https://github.com/pbrentyoung1/newlife/blob/main/README.md) describes Astro static output, TypeScript, Tailwind, Markdown collections, JSON publication indexes, and Hostinger deployment from main. Production output is dist/. Search indexing is currently disabled. HEAD observed on November 29 was `02849c02642c0a7337e65342d4aa27eba54762c6`; refresh the revision before creating a working branch.

[Astro configuration](https://github.com/pbrentyoung1/newlife/blob/main/astro.config.mjs) uses www.newlifespring.org and trailing slashes. [Destinations](https://github.com/pbrentyoung1/newlife/blob/main/src/data/destinations.ts) include a YouTube channel and live URL, but Church Center destinations are blank. These are intended integrations, not proof that replacement services are operational. The existing [design system](https://github.com/pbrentyoung1/newlife/blob/main/docs/DESIGN_SYSTEM.md) governs the redesign and describes required build and brand checks.

Recommended approach:

1. Inspect the actual deployment configuration, branch state, remaining repository docs, and any nested AGENTS.md before implementation.
2. Create an isolated checkout and `continuity/current-site` branch from a recorded revision. Preserve main and the redesign's preview deployment.
3. Reuse Astro's static build pipeline and useful data conventions. Implement the old site's appearance in a clearly separated legacy layout and styles on the continuity branch. Document why the clone's visual requirements differ from the redesign rules.
4. Use one content record for repeated facts and one registry for external destinations. Preserve old page paths initially; normalize trailing slashes with redirects as needed.
5. Use local image, font, and document assets. Replace platform players with native video elements and self-controlled media URLs.
6. Deploy the continuity branch to a separate Hostinger target or upload a versioned static artifact if branch builds are unavailable. Do not repoint the current main deployment until its connections are understood. Verify future main pushes cannot overwrite the temporary site.
7. Keep media binaries outside Git. Store catalog metadata and asset mappings in version control. Keep originals on the network drive and a second verified backup; upload web copies to an appropriate public media origin.

Hostinger is provisional because it is documented in the repository; its account configuration and capacity have not been audited. No new framework, paid service, or hosting purchase is needed to finish planning.

## Phase 1 Preserve the source before shutdown

Capture is the most urgent implementation task because the source cannot be reconstructed reliably from page text alone.

- Discover URLs from navigation, footer, sitemap, internal links, media series, sermon details, event details, and document links. Track source URL, status, target path, dependency, and capture state.
- Save available HTML, styles, scripts needed for reference, and page text. Capture desktop and mobile screenshots, dropdowns, forms, responsive behavior, backgrounds, crop positions, and typography.
- Download available church-owned images, logos, posters, documents, and fonts where permitted. Include CSS background images, lazy-loaded assets, and alternate mobile sources.
- Treat SnapPages assets as at risk even if their URLs still work. A saved HTML page that points to the old CDN is not an independent backup.
- Extract media titles, dates, speakers, series, descriptions, source IDs, thumbnails, captions, and ordering while available. Match them against the network-drive files.
- Record all form destinations and external integrations without submitting visitor data or test donations.
- Store captures and an inventory outside the deployable public folder. Do not publish raw exports containing credentials, private records, or administrative data.

If platform resources are already inaccessible, mark the gap and use the downloaded files, repository assets, or owner-provided originals. Do not depend on recovering anything from Subsplash. Static captures are reference material; dynamic forms, event feeds, and players must be rebuilt or replaced.

Deliverable: a dated, readable source snapshot, asset manifest, URL inventory, and explicit missing-items list. Completion means the site can be recreated even if every source-platform hostname stops responding.

## Phase 2 Build the clone

Build the shared header, desktop dropdowns, mobile menu, footer, and old-site layout first. Recreate the home and visitor pages, then contact, giving, media, ministry, leadership, membership, and other discovered pages. Use the source inventory as the route checklist.

Preserve useful content and navigation while eliminating accidental duplicate rendering. Text extraction shows repeated desktop/mobile blocks; inspect the rendered site before deciding what is actually duplicated for visitors. Use screenshots to compare representative desktop and mobile layouts. Do not treat an HTML mirror as a finished, functional clone.

Replace each integration explicitly:

| Feature | Temporary implementation | Required validation |
| --- | --- | --- |
| Images and documents | Locally hosted copies | No expiring CDN dependencies or missing files |
| Sermons and series | Static catalog, detail pages, native video player | Metadata, playback, seek, poster, direct links |
| Latest sermon | Explicit published catalog ordering | Correct most recent verified recording |
| Livestream | Confirmed independent provider link or embed | Live/offline behavior and next-service information |
| Giving | Confirmed church payment-provider page | Correct organization and destination; no test donation |
| Contact and interest forms | Reproduce in Planning Center; link from corresponding public pages | Field mapping, staff routing, confirmations, owner-arranged tests |
| Events | Planning Center Church Publishing calendar | Current dates, timezone, public visibility, registration destinations |
| Internal announcements | Planning Center Church Publishing | Intended audience, access settings, editorial ownership |
| Groups and next steps | Local content and working contact paths | Correct responsible contacts and links |
| Church app promotion | Retain only if it remains usable | Otherwise remove or replace the call to action |

A visible email and telephone contact is a viable emergency fallback for forms. In-person and mail giving instructions can remain while online giving is unresolved, but must be accurate and the online action must not lead to a dead platform. Recorded files cannot provide a new live broadcast; confirm the broadcast workflow separately.

### Planning Center integration work

Planning Center owns forms; Church Publishing owns the calendar and internal announcements. Keep the public Events page with useful context and a clear calendar link. Keep internal announcement content within its intended Planning Center audience.

Inventory visitor, contact, giving-question, and ministry forms. Map each form's fields, required inputs, responsible staff, confirmation wording, and follow-up workflow. Reproduce each in Planning Center and store its real published URL in the website destination registry. Giving questions are a form workflow; choosing a donation processor remains a separate decision.

Use direct links as the baseline; evaluate embeds only after confirming support and mobile behavior. Coordinate test submissions with the owner and verify staff routing and confirmation states. Confirm which forms visitors can use while signed out.

For the calendar and announcements, confirm actual published destinations, editors, visibility, and update procedures. Check public events while signed out and internal announcements with the intended access. An unlisted link must not be assumed to enforce privacy. Staff should maintain these services independently of website deployments.

## Phase 3 Restore media from the network drive

### Inventory and integrity

Read the share without moving or altering originals. Inventory count, total bytes, file types, duration, codecs, dimensions, and hashes. Identify duplicates, zero-byte files, incomplete downloads, and recordings lacking metadata. Retain the original filename and source ID in every mapping.

Proposed catalog fields: stable ID, slug, original URL/ID, title, service date, speaker, series ID, description, duration, original path, original checksum, web filename, media URL, poster URL, captions URL, publication status, and playback verification status. Do not infer dates or speakers as facts from ambiguous filenames. Mark them for review.

Use a stable series and sermon URL scheme after discovering the source links. Add redirects for source routes under our domains. Links on subsplash.com itself cannot be redirected by controlling the church's domains.

### Web delivery

Downloaded media needs a publicly reachable origin; a private network share cannot serve visitors. Prefer self-hosted MP4 web copies on Hostinger only if storage, transfer limits, acceptable-use terms, and measured delivery support the library. If they do not, select a church-controlled object store/CDN and use a stable media hostname. Provider selection follows the inventory and a current capacity/pricing check.

Prepare browser-compatible renditions where necessary, retaining masters unchanged. A proposed baseline is H.264 video with AAC audio, a reasonable mobile rendition, and MP4 fast-start metadata. Verify against real target devices before processing the entire collection. Preserve available captions and audio-only files; generating new captions is separately estimated work.

Use controls, poster images, metadata-only or no preloading, and no automatic download of entire recordings on archive pages. Verify byte-range requests and seeking, correct content types, HTTPS, cache behavior, and cross-origin settings where required. Adaptive streaming is optional if direct MP4 delivery proves inadequate; it is not a prerequisite for the temporary site.

Capacity planning uses measured data: total web-copy bytes, concurrent viewers, and monthly transfer. For scale only, a 60-minute recording at 2 Mb/s is about 0.9 GB before overhead; 100 full plays use about 90 GB. This is an illustrative calculation, not a measurement of this library. Estimate upload time from actual upstream throughput and leave time for retries and verification.

### Publication and quality

Publish a representative recording first and verify desktop/mobile playback, seeking, captions where supplied, poster loading, and fallback messages. Then transfer in batches, verifying checksums where the destination permits and reconciling uploaded count/bytes against the manifest. Test every published media URL automatically and manually sample each codec/rendition group, including oldest, newest, and long recordings.

Complete the catalog with no orphaned published entries. Keep incomplete entries out of functioning-playback claims. Maintain a clear archive restoration queue if contingency staging is necessary.

## Phase 4 Validate and launch

Target December 2 for production, before the December 3 shutdown. Confirm the exact termination time and do not assume the source remains available through that day.

| Date | Work and exit condition |
| --- | --- |
| November 29 | Confirm constraints; capture source and inventory network media as soon as implementation starts |
| November 30 | Complete source preservation; shared clone layout and essential pages on a preview; select media delivery after inventory |
| December 1 | Complete remaining pages and integrations; transfer media; conduct route, responsive, and playback QA |
| December 2 | Resolve launch blockers; publish, change web DNS as needed, enable old-domain redirects, and verify production |
| December 3 | Contingency checks and restoration follow-through; assume old platform is unavailable |

This is a target schedule, not a confirmed effort estimate. Reassess after capture and media inventory. Owners: technical implementation and verification handled in this project; church owner supplies access, confirms facts and service destinations, and coordinates form delivery and streaming tests.

## Domain transition and search

Follow [Redirect strategy](REDIRECT_STRATEGY.md) for the initial URL map, Search Console steps, and later redesign transition.

Preserve a snapshot of existing DNS before changing web records. Keep MX, SPF, DKIM, DMARC, and other mail/service records intact. Ownership of newlifecrc.org allows redirects but does not prove email hosting is independent of the canceled subscription; confirm that office and other published mailboxes will continue working.

Provision TLS for the new apex and www hostnames, and for both old hostnames used for HTTPS redirects. Choose one canonical hostname. Recommended: www.newlifespring.org, matching the current code. Redirect the apex to it and redirect old-domain page paths to corresponding new pages with permanent redirects. Preserve meaningful query strings and avoid redirect chains or sending every old page to the homepage.

Review staging noindex directives and HTTP headers separately from production. At launch, use production canonicals and sitemap and remove prelaunch indexing blocks only from the public continuity site. Keep the redesign preview excluded from search. Verify real 404 responses for unknown routes.

## Risks and recovery

| Risk | Mitigation |
| --- | --- |
| Source disappears before preservation | Capture first; treat missing resources as unavailable and record replacement needs |
| Network media is incomplete or too large to upload in time | Hash/inventory early; verify a sample; stage recent media while retaining full archive as open work |
| Giving, forms, app, or livestream expires with Subsplash | Replace each dependency; provide honest working fallbacks |
| Redesign overwrites continuity production | Separate deployment target/branch and verify automatic deployment wiring |
| Source content conflicts | Maintain issue list; confirm facts with church owner before publication |
| Domain move interrupts email | Preserve mail DNS and verify mailbox/service continuity |
| New hosting fails after old host is gone | Retain a known-good deployable artifact and a minimal static continuity page on the new hosting |

Recovery should redeploy the last verified artifact on the new host. DNS rollback to the old platform is only useful while that service still works; it is not the recovery plan after December 3.

## Transition to the redesign

Keep emergency visual work isolated. Reuse verified content, media catalog, redirects, and independent service destinations in the redesign through reviewed changes. Launch the redesign separately with route mapping and regressions checked. Keep the old-domain redirects and media URLs stable through that second transition.
