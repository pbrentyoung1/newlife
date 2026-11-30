# Media upload and YouTube transition

Agreed direction: host downloaded recordings ourselves first, then switch individual sermons to YouTube embeds as Brent adds them. Keep sermon page URLs stable. This document is a plan; no media has been uploaded yet.

## Separate media from website releases

Keep recordings outside Git and outside the website ZIP. Website deployments must preserve the server's `recordings/` directory: never delete or replace the entire document root, and exclude recordings from any deployment synchronization deletion. Back up website files separately from the media library.

Use relative public paths shared by the clone and eventual redesign:

```
/recordings/2024/6kqyk2m/video.mp4
/recordings/2024/6kqyk2m/audio.mp3
/recordings/2024/6kqyk2m/artwork.jpg
```

Use stable sermon IDs, not titles, for directories. Preserve original downloads and metadata on Synology and the local drive. Never upload downloader credentials, sidecars, or private metadata. Do not overwrite a published file with different bytes: use a versioned filename for corrections and update its mapping.

## Transfer process

1. Confirm the clone site's actual document root, available encrypted file-transfer access, disk quota, bandwidth terms, and backup behavior in Hostinger. Do not assume the redesign site uses the same root. Prefer resumable SFTP when available; use another verified encrypted transfer method if necessary. Keep credentials outside Git and logs.
2. Inventory all available years before estimating total capacity. The verified 2024 batch is 12 videos, 12 audio files, and 12 artwork images totaling 3.971 GB; it is not a complete year. Start with one of the six recordings already matched to a captured page. Prioritize recent recordings when their downloads are verified, then the remaining matched pages and older archive additions.
3. Generate a transfer queue from the manifest: source path, destination path, bytes, SHA-256, state, attempt/error, verified timestamp. States: pending, uploading, uploaded, verified, published. Recheck source hashes if files changed. Resume only matching interrupted uploads; skip only verified matching destinations.
4. Upload in small batches, initially two concurrent files, under temporary names that do not expose a playable MP4 URL. Resume interrupted transfers. Compare remote byte count and SHA-256 using host shell access if available; otherwise download the uploaded file for checksum verification. Size alone is not integrity verification. Rename to the final filename only after verification.
5. Test the first sermon end to end before uploading the remaining batch. Require HTTPS, correct media MIME type, byte-range requests returning 206 with correct Content-Range, and actual playback/seek checks near the start, middle, and end on desktop and a mobile browser. Inspect codecs and MP4 startup behavior; create web-compatible derivatives if necessary, retaining originals. Record derivative hashes separately.
6. Upload files before publishing page mappings. The current player supports `media[id].src` for MP4 and optional captions; audio download/player support and YouTube support still require implementation. Example existing mapping: `"6kqyk2m": {"src": "/recordings/2024/6kqyk2m/video.mp4"}`. Do not activate unverified files or imply missing media is available.
7. Rebuild/audit the site, preview the affected pages, deploy the small website artifact while preserving recordings, and record the media manifest and site commit together. Retain restoration notices for missing sermons. Six 2024 sermons need new archive pages; verify original slugs where recoverable before assigning routes.

## Capacity and rollback

Measure available storage again before each major batch; the earlier account inspection is not a current quota guarantee. Budget for existing sites, all selected media, backups, and the largest temporary upload or derivative. Keep a proposed 20% free-space reserve until actual account requirements are confirmed. Estimate transfer usage from delivered bytes: 100 complete views of a 300 MB video is approximately 30 GB, before audio or other traffic. Monitor actual hosting usage after launch.

If a file fails verification, leave its page unchanged and retry that file. If a published mapping fails, roll back the page mapping/build; preserve verified hosted files for retry. No source deletion is part of the upload workflow.

## Switch a sermon to YouTube

1. Brent uploads the recording to YouTube and supplies its video ID. Record the ID against the existing sermon ID with local fallback path and verification status. Do not publish an assumed YouTube URL.
2. Implement provider selection in the player and update the static audit to permit only the intended YouTube embed hosts. Current code does not yet render YouTube embeds.
3. Verify processing is complete, embedding is allowed, and playback works signed out on desktop/mobile. Preserve title, date, artwork, captions where available, and the existing sermon page URL.
4. Publish the embed and retain the hosted MP4 for a proposed seven-day rollback window. Keep MP3 available if the church wants audio downloads; it saves substantially more space to retire video first.
5. Before removing a hosted MP4, confirm the embed still works, source backups exist, and no current pages or downloads link to that file. Log the retired file and bytes recovered. Removal is a separate explicit cleanup action, not automatic during deployment. If external direct-file links are known, plan their handling rather than silently breaking them.

## Next implementation batch

- Confirm Hostinger transfer access/document root and inventory 2025–2026 downloads.
- Build a manifest-driven resumable upload helper with dry-run, integrity verification, and a transfer ledger.
- Pilot one matched 2024 sermon, then complete the verified batch and six new archive pages.
- Add audio support and per-sermon local/YouTube provider selection.

Reference: `MEDIA_2024.md`, `media-2024-manifest.json`, and `../docs/DEPLOYMENTS.md`.
