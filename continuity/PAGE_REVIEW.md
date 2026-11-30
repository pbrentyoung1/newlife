# Website page review — November 29, 2026

Brent requested a full pass through the temporary site. This pass covers all 68 preserved routes plus the 404 page. Changes are on `continuity/current-site`, isolated from the redesign. The site is still a local, noindex preview; production deployment and live redirect testing remain separate launch tasks.

## Shared fixes

- Replaced fragile legacy navigation with server-rendered disclosure menus. Fixed expanded mobile menus spilling sideways; keyboard activation, submenu switching, and Escape dismissal checked.
- Rebuilt the footer with readable columns, usable phone/email links, physical and mailing addresses, and Church Center links. Added it to pages that lacked it.
- Confirmed church office hours: **Tuesday–Friday, 9 a.m.–2 p.m.** School hours remain separate.
- Corrected white-on-white text, oversized paragraphs marked as headings, cramped nested columns, excessive image sizes, and empty headings.
- Removed overlapping decorative section shapes that covered content. Image rows no longer reserve an empty grid cell for legacy clearfix elements.
- Kept old route paths and canonical destinations intact for the prepared redirect map, including the misspelled historical `/chruch-planters/` path. Corrected its displayed browser title.

## Page-by-page results

Every route below received rendered-content and responsive structural checks. Screenshots were inspected across the shared page templates and the pages with substantial layout changes; this is not a pixel-for-pixel comparison against every original page.

| Page | Review and changes |
| --- | --- |
| `/` | Simplified hero, readable mission, three recent message cards, visit information, community photos, and Church Center actions. |
| `/who-we-are/` | Removed duplicate responsive introductions. Rebuilt history into chronological sections and compact photos; corrected the “2023” era label to 2003 based on the dates in that section. |
| `/our-leaders/` | One consistent roster across devices; compact portrait grid. Desktop source roster and meeting day retained provisionally. |
| `/our-team/` | Rebuilt seven staff profiles with readable biographies, correctly paired photos, roles, and contact links. |
| `/our-partners/` | Readable typography, image sizing, and partner links; corrected copy typos. |
| `/events/` | Clear Church Center calendar and community links; no empty legacy calendar widget. |
| `/small-groups/` | Removed duplicate responsive section, limited portrait size, preserved class descriptions and contact fallback. |
| `/children/` | Fixed covered tagline, image grid, heading grammar, and contact section contrast. |
| `/youth/` | Preserved Wednesday 6:30 p.m. source information, calendar action, and photos; retained working anchor/slide handling. |
| `/women/` | Improved quote/body hierarchy and photo grid; existing contact form link retained. |
| `/preschool/` | Fixed invisible introduction, FM 2920 address typo, photo grid, hours hierarchy, and missing footer. Tour action now contacts the school directly. |
| `/contact/` | Separated church/school contacts, confirmed office hours, directions, and mailing address. |
| `/church-membership/` | Corrected “five steps”; clarified PDF brochure link label while preserving its destination. |
| `/most-recent-sermon/` | Clean latest-message heading, date, recording status, and archive link. |
| `/message-archive/` | Consistent cards for all 30 captured messages; readable titles/dates and fallback artwork. Removed misleading “WATCH LIVE” display prefix from past services. |
| `/live-streaming/` | Single clear YouTube action; Sunday 10 a.m. Central Time. |
| `/give/` | Online, in-person, and mailing options with office contact. |
| `/i-m-new/` | Consolidated repeated FAQs, service/address details, children’s ministry, and contact action. |
| `/visit-us/` | Preserved faith introduction and discipleship content; corrected grammar and shared readability. |
| `/connect-card/` | Removed repeated headings and nonexistent embedded-form instructions; direct contact action until owner supplies final form. |
| `/chruch-planters/` | Readable long-form sections and images; corrected spelling errors without changing ministry descriptions. |
| `/our-denomination/` | Removed duplicated closing paragraph and corrected wording; historical/current factual claims flagged below. |
| `/youth-2/` | Replaced empty template with useful links to the current youth page and calendar. |
| `/what-does-it-mean-to-be-a-christian/` | Corrected list heading/count mismatch, readable prose, and resource/contact links. |
| `/what-we-believe/` | Converted belief paragraphs from oversized headings to body text; preserved doctrinal wording. |
| `/students/` | Removed conflicting template service times; links to the substantive youth ministry page. |
| `/discipleship/` | Corrected “disciple means,” “They walked,” and Faithwalking spelling; reduced oversized introductory text. |
| `/wondering-about-god/` | Corrected missing words and shared typography; preserved next-step link. |
| `/volunteer-signup/` | Clean heading and accurate contact instructions instead of nonexistent form controls. |
| `/small-groups-less-than-20-groups/` | Removed internal template label; clear small-group invitation and link to ministry page. |
| `/small-groups-20-groups/` | Same cleanup; existing URL retained for migration. |
| `/prayer-request/` | Clear prayer invitation and office contact; owner retains control of future form/privacy choices. |
| `/event-signup/` | Removed `[EVENT NAME]`, `[LOCATION]`, and `[TIME]` placeholders; directs visitors to calendar details. |
| `/bible-reading-group-signup/` | Readable invitation and contact action; no nonexistent form instructions. |
| Four `/media/series/…` routes | Rebuilt with series artwork and the same readable message cards as the archive; removed obsolete play overlays. |
| Thirty `/media/{id}/…` routes | Checked individually for rendering, headings, local targets, and responsive width. Shared clean title/date/recording-status layout; original message descriptions preserved. No recordings are falsely presented as playable. |
| `/404.html` | Styled recovery page with homepage, archive, and contact links; remains noindex. |

The complete route-by-route, width-by-width evidence is in `page-review-audit.json`; all media and series URLs are listed there individually.

## Verification

- Production-style static build: 69 HTML pages including 404.
- Responsive browser checks: every preserved route at nominal iframe widths 320, 390, 800, and 1280 px (272 combinations). Native scrollbars reduce the content width by 15 px on this machine. Checks cover horizontal overflow, one H1, footer, empty headings, accessible link names, and broken images that have loaded. Static audit independently checks all local image/link destinations, including lazy images.
- Mobile and desktop menu interaction checks, plus Escape dismissal. Image-background contrast and actual readability inspected visually; a computed solid-background text-contrast scan supplements this, not a complete accessibility certification.
- Static audit checks local links/assets, canonical prefixes, retired-platform dependencies, and unexpected legacy embedded interactions. Redirect generation validates all 72 destinations exist. Live Apache/LiteSpeed redirect responses remain untested until staging.
- No form submissions, account changes, video playback claims, production deployment, or DNS changes in this pass.

## Content requiring owner confirmation

1. **Council roster and meeting day:** desktop source says fourth Thursday and lists Scott Schreiber, Max Way, Shan Kelley, Randy Wester, John & Lesa LaWall, Doug Felts, and Larry & Lisa Krouse. Mobile differed. Brent will check; desktop version is provisional, not verified.
2. **Related titles:** Randy Wester is “Deacon” on Small Groups but “Elder / Treasurer” on Council. School Board names Samantha Medore as director while Our Team names Samantha Woodhurst. These are preserved source conflicts, not assumptions about identity or current officeholders.
3. **Older denomination copy:** membership/congregation counts, chaplain location, and the claim that all current/previous pastors trained at Calvin may be outdated (Doug’s bio names other institutions). Confirm or replace with approved evergreen wording before launch.
4. Ministry schedules and partner descriptions are preserved from the source; only church office hours have been explicitly reconfirmed in this review.

## Separate launch work

Brent owns manual form creation. Existing Contact New Life form links remain on Contact, Women, and I’m New; Giving now uses direct office contact and Students links to Youth. Connect Card 1378821 remains unlinked. No new forms were created or edited in this pass.

Local recordings are still awaiting inventory/mapping from `A:\Sermon Recordings`. Retain the restoration notice until hosted files and actual seeking/playback work. Production cutover, indexing enablement, TLS/301 tests, and Search Console migration remain on the launch checklist.
