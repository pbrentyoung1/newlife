# New Life domain redirect strategy

> **Plan update — November 29, 2026:** The clone will launch on Hostinger at **www.newlifecrc.org**, preserving its URLs. The redesign remains on **www.newlifespring.org** as a protected preview. Domain migration, cross-domain redirects, and Search Console Change of Address are deferred until the redesign is finished. The implementation authority is [Git/deployment strategy](site/docs/GIT_DEPLOYMENT_STRATEGY.md) and [Hostinger checklist](site/continuity/HOSTINGER_CHECKLIST.md). Any immediate move to newlifespring.org described below is superseded.

Use the temporary clone to move from newlifecrc.org to www.newlifespring.org while preserving existing page paths. Launch target: December 2, 2026. Configuration is planned, not deployed. The www canonical hostname remains the recommendation pending confirmation.

## Search migration rules

Use server-side 301 redirects to equivalent pages, directly to their final URLs. Avoid unrelated homepage redirects. Retain redirects at least one year; this project should keep them indefinitely. Update internal links, self-referencing canonicals, and the sitemap. Remove production noindex blocks and allow crawling. Inventory old URLs from sitemaps, Search Console, analytics, and links, including media and downloads. Return 404/410 for removed content without a replacement. Monitor indexing and traffic; temporary ranking changes remain possible. These measures support continuity but cannot guarantee unchanged rankings. [Google site migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

## Initial page mapping

Every row applies to HTTP and HTTPS, with and without www on newlifecrc.org. Both slash variants should reach the listed destination directly. Each destination must exist before its redirect is enabled.

| Old path | New absolute URL | Status |
| --- | --- | --- |
| / | https://www.newlifespring.org/ | Planned 301 |
| /i-m-new | https://www.newlifespring.org/i-m-new/ | Planned 301 |
| /contact | https://www.newlifespring.org/contact/ | Planned 301 |
| /give | https://www.newlifespring.org/give/ | Planned 301 |
| /most-recent-sermon | https://www.newlifespring.org/most-recent-sermon/ | Planned 301 |
| /live-streaming | https://www.newlifespring.org/live-streaming/ | Planned 301 |
| /message-archive | https://www.newlifespring.org/message-archive/ | Planned 301 |
| /who-we-are | https://www.newlifespring.org/who-we-are/ | Planned 301 |
| /our-leaders | https://www.newlifespring.org/our-leaders/ | Planned 301 |
| /our-team | https://www.newlifespring.org/our-team/ | Planned 301 |
| /our-partners | https://www.newlifespring.org/our-partners/ | Planned 301 |
| /events | https://www.newlifespring.org/events/ | Planned 301 |
| /small-groups | https://www.newlifespring.org/small-groups/ | Planned 301 |
| /children | https://www.newlifespring.org/children/ | Planned 301 |
| /youth | https://www.newlifespring.org/youth/ | Planned 301 |
| /women | https://www.newlifespring.org/women/ | Planned 301 |
| /preschool | https://www.newlifespring.org/preschool/ | Planned 301 |
| /church-membership | https://www.newlifespring.org/church-membership/ | Planned 301; capture pending |

This seed map comes from the source inventory. Expand it with sermon, series, event, beliefs, faith, document, and historical URLs before launch. Track each added URL's replacement, rationale, and verification result. Third-party Subsplash URLs cannot be redirected through church-domain ownership.

## Hosting implementation requirements

The old domain needs an independent web endpoint after Subsplash closes. DNS alone does not redirect page paths. Select the redirect mechanism after inspecting Hostinger configuration; do not assume registrar forwarding provides path preservation or HTTPS.

Provision valid TLS for both old hostnames and both new hostnames. Keep domain renewal and certificate renewal assigned to an owner. Preserve mail DNS and Search Console verification records. Handle robots.txt and verification endpoints deliberately rather than blindly applying page rules.

Apply explicit exceptions before general path rules. Preserve meaningful query parameters; inventory any parameters that identify distinct content. Normalize new apex traffic directly to the canonical www destination. Ensure rules never redirect the canonical host to itself. Unknown paths must not silently become successful homepages.

Keep public landing pages for Events, Contact, and visitor information on the new domain. Their actions lead to Planning Center; internal announcements remain there. This preserves useful public context while church staff maintain forms and calendars independently.

## Search Console handoff

Verify ownership of old and new properties under the same Google account and retain verification through cutover. After the site and 301 redirects work, use Change of Address for applicable old hostname properties, including www and apex; a request for one does not automatically cover its subdomains. Resolve critical tool checks before submission. The later redesign changes paths within the same domain, so it does not require another domain Change of Address. [Google Change of Address instructions](https://support.google.com/webmasters/answer/9370220).

Record the submitting account owner, source and destination properties, submission date, and result in the launch log. Search Console access has not yet been inspected. Submit the new sitemap and retain a dated old URL inventory for comparison.

## Verification and monitoring

Generate a test matrix from every mapping: both old hostnames, both protocols, and slash variants. Verify the first response is 301, Location is the expected final URL, and the destination returns 200 with matching content and canonical metadata. Check representative query parameters, media details, downloads, TLS, loops, and deliberately nonexistent paths.

Save results with source URL, expected destination, actual status, final URL, hop count, and test time. At launch, inspect important pages in Search Console. Review migration daily during launch week and weekly for the first month; retain longer monitoring if indexing or traffic has not settled. Investigate unexpected 404s, blocked pages, wrong canonicals, and missing high-traffic destinations.

## Redesign transition

When the redesign is ready, create a second reviewed map. For example, if visitor content moves to /visit/, change the old-domain /i-m-new redirect to /visit/ directly and also redirect the temporary new-domain /i-m-new/ URL there. Do not leave a two-stage old-domain-to-clone-to-redesign chain. Final redesign destinations depend on equivalent content being ready; repository route names alone do not establish equivalence.
