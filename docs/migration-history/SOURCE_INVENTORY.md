# New Life source inventory

> **Plan update — November 29, 2026:** The clone will launch on Hostinger at **www.newlifecrc.org**, preserving its URLs. The redesign remains on **www.newlifespring.org** as a protected preview. Domain migration, cross-domain redirects, and Search Console Change of Address are deferred until the redesign is finished. The implementation authority is [Git/deployment strategy](site/docs/GIT_DEPLOYMENT_STRATEGY.md) and [Hostinger checklist](site/continuity/HOSTINGER_CHECKLIST.md). Any immediate move to newlifespring.org described below is superseded.

Reviewed November 29, 2026 through public page extraction and selected GitHub files. This is an initial inventory, not a complete crawl or visual snapshot. Some web results carry older crawl dates; current content, rendered appearance, and embedded behavior must be captured directly before implementation. No raw source assets or media have been downloaded during planning.

## Public routes

Preserve these paths on the temporary site, allowing a deliberate trailing-slash normalization. Priority A means essential continuity; B means required full-clone content. Both remain in scope.

| Source route | Page | Priority | Capture or replacement work |
| --- | --- | --- | --- |
| [/](https://www.newlifecrc.org/) | Home | A | Hero, visit CTA, recent media, series, service/location, app promotion |
| [/i-m-new](https://www.newlifecrc.org/i-m-new) | Visitor information | A | Visit information, photos, connection form, faith link |
| [/contact](https://www.newlifecrc.org/contact) | Contact | A | Church/school details, form, conflicting hours |
| [/give](https://www.newlifecrc.org/give) | Giving | A | Subsplash destination must be replaced; help form |
| [/most-recent-sermon](https://www.newlifecrc.org/most-recent-sermon) | Latest recording | A | Independent player and catalog ordering |
| [/live-streaming](https://www.newlifecrc.org/live-streaming) | Livestream | A | Replace Subsplash embed; confirm broadcast provider |
| [/message-archive](https://www.newlifecrc.org/message-archive) | Sermon archive | A | Rebuild library; discover all sermon and series routes |
| [/who-we-are](https://www.newlifecrc.org/who-we-are) | Identity and history | B | Images, beliefs destination, history and placeholder review |
| [/our-leaders](https://www.newlifecrc.org/our-leaders) | Council and school board | B | Portraits; conflicting rosters and meeting day |
| [/our-team](https://www.newlifecrc.org/our-team) | Staff | B | Portraits, biographies, contact links |
| [/our-partners](https://www.newlifecrc.org/our-partners) | Partners | B | Images, organization links, page body capture |
| [/events](https://www.newlifecrc.org/events) | Events | B | Dynamic details not established by text extraction; inspect calendar |
| [/small-groups](https://www.newlifecrc.org/small-groups) | Groups | B | Capture body, contacts, schedules and forms |
| [/children](https://www.newlifecrc.org/children) | Children | B | Capture images, ministry information and interactions |
| [/youth](https://www.newlifecrc.org/youth) | Youth | B | Capture ministry content and contact paths |
| [/women](https://www.newlifecrc.org/women) | Women | B | Capture content, schedules and contact paths |
| [/preschool](https://www.newlifecrc.org/preschool) | Preschool | B | Preserve connection to independent school website |
| [/church-membership](https://www.newlifecrc.org/church-membership) | Membership | B | Navigation destination found; page retrieval failed, so capture still required |

Additional discovery: determine whether About Us, Connect, Next Step, and Media are only dropdown parents or public landing pages. Follow the beliefs and becoming-a-Christian links. Enumerate media detail/series routes, event details, downloads, hidden linked pages, legal pages, sitemap URLs, and footer links. Do not assume the 18 listed routes exhaust the site.

## Dependencies to eliminate or verify

| Dependency | Evidence | Required action |
| --- | --- | --- |
| SnapPages website and image CDN | Home footer and storage1.snappages.site image links | Capture content and host required assets independently |
| Subsplash recorded video | Home, latest recording, media pages | Replace with downloaded media and local catalog |
| Subsplash live embed | Live Streaming page | Confirm independent broadcast destination |
| Subsplash giving | Give page | Confirm replacement or accurate temporary giving instructions |
| Platform forms | Visitor, contact, and giving forms visible | Reproduce in Planning Center; map fields, recipients, confirmations, and URLs |
| Church app promotion | Home and Events | Confirm app survival; remove broken promotion if unavailable |
| Event behavior | Events body does not expose a full calendar in extraction | Capture current events; use Planning Center Church Publishing calendar |
| Internal announcements | Owner selected Planning Center Church Publishing | Confirm audience and editors; keep internal content outside public build |
| School and Facebook | Existing public links and repository destinations | Verify destinations; keep independent links |
| YouTube | Configured in repository destinations.ts | Validate ownership and playback/live behavior before adopting |
| Church Center | Empty strings in repository destinations.ts | Obtain actual URLs; never fabricate links |

Assumption from owner: no Subsplash files will be accessible. Treat all Subsplash-powered functions as needing independent replacements, even if they still respond during capture.

## Content issues needing decisions

- Contact body lists Monday–Friday, 9 a.m.–3 p.m.; the common footer lists Tuesday–Friday, 9 a.m.–2 p.m. Confirm the current office hours. [Contact source](https://www.newlifecrc.org/contact).
- Council descriptions list different meeting weekdays and different rosters in repeated blocks. Confirm current membership and meeting schedule before reproducing either version. [Leaders source](https://www.newlifecrc.org/our-leaders).
- Archive and identity pages expose editing placeholders; archive also contains filler text. Remove accidental placeholders from the public clone. [Archive](https://www.newlifecrc.org/message-archive), [identity](https://www.newlifecrc.org/who-we-are).
- Repeated extracted sections may be alternate responsive versions. Screenshot the actual layouts before deduplicating visible content.
- The live page uses a fixed CDT label. Prefer Central Time or America/Chicago-aware display so winter dates do not claim daylight time. [Live page](https://www.newlifecrc.org/live-streaming).
- Latest-sermon dates vary across cached page results. Derive the actual newest published recording from the verified catalog, not cached text alone.
- Do not change email addresses to the new domain merely because the website domain changes. Verify mailbox continuity and approved contact addresses.

## Asset and media manifest requirements

For each asset record source URL, page usage, local relative path, file type, dimensions/duration, byte size, checksum, capture status, and replacement status. For media include the additional metadata specified in the migration plan.

Initial state: source pages partially reviewed; screenshots pending; asset capture pending; network share path pending; media count/size pending; exact sermon/series URL mapping pending; hosting and DNS state uninspected.
