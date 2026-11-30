# New Life migration handoff — November 30, 2026

## Resume here

Repository: https://github.com/pbrentyoung1/newlife

Use `continuity/current-site` for the temporary clone. `main` is the separate redesign. Do not merge the entire clone into main. Brent will upload recordings from his work computer, where the source files are already available and transfer speed is better.

Paste this into a new Codex conversation after opening the checkout:

> Continue the New Life Church migration. Read docs/HANDOFF.md, continuity/STATUS.md, docs/DEPLOYMENTS.md, and continuity/MEDIA_UPLOAD_STRATEGY.md first. Work on continuity/current-site. The preview is on Hostinger; production stays at www.newlifecrc.org, while main/newlifespring.org is the redesign. I am uploading recordings from this computer. Inspect the current working tree and hosting state before changing anything. Preserve recordings, existing sermon URLs, email DNS, and the spreadsheet updater. Do not create forms; I handle those manually.

This repository contains project context, not the full original conversation. No chat-history transfer is required to continue the documented work.

## Set up the work computer (Windows)

Install Git and Node.js 24 LTS from their official installers if absent. The updater uses an existing bundled Node 24 when present, otherwise the normal Node installation. It does not need Codex running. Open PowerShell in a suitable parent folder:

```powershell
git clone --branch continuity/current-site https://github.com/pbrentyoung1/newlife.git newlife-continuity
cd newlife-continuity
node --version
npm ci
npm run continuity:prepare
npm run continuity:build
npm run continuity:preview
```

The preview command reports its localhost URL and stays running until Ctrl+C. The preserved public HTML/assets are now committed under `continuity/source-capture/`; no source downloads from Subsplash are required. Older capture scripts still write a sibling capture folder for historical preservation; they are not part of the build or weekly update process. Do not rerun capture against a changed production site.

For routine updates open `Media Updates/START HERE.txt`, edit `Sermons.xlsx`, save/close Excel, and double-click `Update Website.cmd`. It creates `Media Updates/UPLOAD-THIS.zip`. One new sermon per date is supported; existing IDs/URLs must remain unchanged. New sermons are standalone, not automatically assigned to a series. The updater does not push Git or upload files. See `continuity/MEDIA_UPDATER.md` for recovery and implementation details.

## What is deployed

- Temporary Hostinger preview: https://reasoned-lightgray-falcon-33.hostingersite.com/
- Intended clone production: https://www.newlifecrc.org
- Redesign: https://www.newlifespring.org, branch main; keep protected/noindex until its later launch.
- Brent manually uploaded/extracted the site. File Manager extraction created nested folders; the remedy was moving the extracted contents into the actual outer public_html, merging and replacing matching files. Do not put a second public_html inside it.
- Three YouTube embeds were confirmed in hosted HTML. November 29 playback was tested in the hosted browser. Brent subsequently reported the November 22 standalone/artwork correction works. The spreadsheet updater setup was tested locally; it has not been claimed deployed.
- The original 214639 ZIP contains YouTube mappings (commit f998b16). The 222435 ZIP contains The Letters correction (cbb97b0). The updater was added at 107f5ec. Later handoff commits make builds portable. Refer to the current Git history rather than assuming a prepared ZIP was uploaded.
- Preview remains noindex. DNS cutover, production indexing, production TLS/redirect verification and final release tagging are outstanding. Current docs do not establish that production has moved off Subsplash.
- Hostinger preview substitutes its hostname into HTML canonicals AND church email addresses. Verify production canonicals and office/preschool email links after connecting the real domain. Do not use the preview's rewritten email links.

## Upload recordings from work

Keep local originals in their existing year/title-directory/video.mp4 structure. The website uses stable sermon IDs for hosted directories. Upload recordings separately from Git and site ZIPs. Do not rename or delete original downloads.

Read `continuity/media-2024-manifest.json`: each sermon supplies its ID, local relativePath, mediaDirectory, byte count and SHA-256. Ignore its old computer-specific sourceRoot and join each relativePath to your work computer's 2024 folder.

Example mapping for Reaching out in Faith (ID 6kqyk2m):

```
Your 2024 folder/<original sermon directory>/video.mp4
  -> <actual site document root>/recordings/2024/6kqyk2m/video.mp4
Your 2024 folder/<original sermon directory>/audio.mp3
  -> <actual site document root>/recordings/2024/6kqyk2m/audio.mp3
Your 2024 folder/<original sermon directory>/artwork.jpg
  -> <actual site document root>/recordings/2024/6kqyk2m/artwork.jpg
```

1. Confirm the preview/clone website's actual document root and encrypted file-transfer credentials in Hostinger. Do not use the redesign root. Credentials and confirmed transfer endpoint are NOT stored in Git; obtain them from Hostinger. Resumable SFTP is preferred where available. A transfer automation helper has not been built.
2. Check available storage and plan limits again. Only the 2024 batch has been fully inventoried: 12 videos + 12 audio files + 12 images, approximately 3.971 GB. This is July–October coverage, not all 2024. 2025/2026 inventory remains outstanding.
3. Upload one matched sermon first. Use temporary filenames during transfer, verify SHA-256 and byte count, then rename to final names. Do not upload downloader sidecars or private metadata. Keep source backups.
4. Verify HTTPS, correct MIME type, 206 byte-range responses, actual desktop/mobile playback and seeking before activating the row. The updater checks range/MIME for local MP4 links but cannot prove the entire file is intact.
5. In the corresponding spreadsheet row, enter `/recordings/2024/6kqyk2m/video.mp4` under Hosted MP4. Keep its existing ID. Leave YouTube blank for local playback. For artwork, copy the image into `Media Updates/Artwork` under a distinct name and put that filename in the sheet. Audio files may be stored on the host, but audio-player/download integration is not yet implemented.
6. Run Update Website; upload UPLOAD-THIS.zip, extract into a temporary folder, move its contents to the real public_html and overwrite matching files. Preserve recordings/. Test the affected live pages.
7. Repeat in small batches. Six of the 12 verified 2024 files match captured pages; six need new rows/pages. See `continuity/MEDIA_2024.md` for that list. A new spreadsheet-generated URL is not proof of the original Subsplash URL; historical slugs should be recovered where possible for redirects.

Optional read-only source verification (requires the original item-metadata.json and completed .part.json sidecars):

```powershell
node scripts/verify-media-downloads.mjs "D:/Your Recordings/2024" "./verified-2024-local.json"
```

Do not commit that machine-specific report. All videos/audio, uploader credentials, ZIPs and backups stay outside Git. No recordings had been uploaded as of Brent's last report; verify hosting before assuming that remains true.

## YouTube mapping and artwork

| Service date | Site ID | YouTube ID | Notes |
| --- | --- | --- | --- |
| 2026-11-29 | cfsgwz7 | LMVcJWU3Ync | Full livestream; hosted playback observed |
| 2026-11-22 | m9sc7vq | ZT8mUERsq5Q | The Letters; standalone; own artwork |
| 2026-11-15 | vt2xtck | 3NHKS9ZYFYE | YouTube description says What Is Truth?; no additional title/series change approved |

YouTube takes priority when a row contains both sources. Changing provider preserves the page URL. Keep hosted video for a rollback window after a successful YouTube switch; remove it only as a deliberate cleanup after checking references and backups. No deletion is automated.

## Decisions and remaining launch work

- Subsplash shutdown December 3; target hosting cutover December 2. Clone retains old domain, so no cross-domain move or Search Console Change of Address yet.
- Finish priority media restoration; incomplete sermons retain restoration notices. Do not assume access to Subsplash files.
- Brent manually manages forms. Donna at office@newlifecrc.org is the notification recipient. Do not create/configure forms without a new request. Existing Contact form URL is retained; calendar/announcements use Planning Center Church Publishing.
- Confirmed office hours Tuesday–Friday 9 a.m.–2 p.m. Council roster/meeting day and staff naming/title conflicts remain pending; see PAGE_REVIEW.md.
- New transparent logos are committed in continuity/public/branding. No Desktop image files are required to rebuild.
- Before DNS cutover follow continuity/HOSTINGER_CHECKLIST.md: production backup, domain attachment, SSL, redirects/404, correct email links and canonical/sitemap URLs, explicit indexing enablement, and public-domain verification. Preserve MX/SPF/DKIM/DMARC and other DNS records. Do not switch nameservers blindly.
- Keep all old page paths while the clone is live. The four navigation aliases are same-domain redirects. Revisit old-to-new URL mappings when redesign is finished.

## Keep both computers consistent

Before editing: `git status`, then `git pull --ff-only` only with a clean working tree. After a successful update, review and commit the workbook, artwork, integrations, additional-sermons inventory and generated content, then push continuity/current-site. Do not force push or discard uncommitted edits. Excel files cannot be safely auto-merged: use one editor/computer at a time. The updater intentionally permits local uncommitted operator builds and records that in its package manifest.

Rebuild ZIPs from the repository; they are not tracked. Preserve deployment ZIPs locally for rollback, and record actual uploads/checks in docs/DEPLOYMENTS.md. Logs/screenshots and browser sessions from the original computer are not transferred. Historical local planning documents are archived under docs/migration-history; this handoff and current branch docs supersede their earlier domain-migration instructions.

## Fresh-checkout verification

On November 30, a separate local clone of continuity/current-site completed npm ci and the full Windows PowerShell updater: 30 spreadsheet rows validated, 69 HTML pages built, audit errors empty, and UPLOAD-THIS.zip generated. The source capture used was the tracked continuity/source-capture directory. This confirms the handoff build; it is not a Hostinger deployment.
