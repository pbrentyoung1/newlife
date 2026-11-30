# 2024 sermon download verification

Verified November 29, 2026 (America/Chicago) after Brent removed the duplicate nested folder.

- Source: `A:\Sermon Recordings\2024`. Read-only inspection; no source files modified.
- 12 unique sermons, July 7 through October 19, 2024. This is the coverage present, not a claim that every 2024 service is included.
- 12 MP4 videos, 12 MP3 audio files, and 12 JPEG artwork files; 3.971 GB combined.
- All 36 assets match completed-download SHA-256 checksums and recorded byte counts. Files were stable during hashing. Artwork sidecars omit total_bytes; completed bytes and SHA-256 both match.
- No duplicate sermon IDs or incomplete download files remain in this folder. Download sidecars and metadata are retained.
- Six short IDs exactly match captured sermon pages; six more need archive pages. All six captured 2024 messages have matching downloads.
- Codec compatibility, actual playback, and HTTP seeking are not verified by checksums.

## Page mapping

| Date | Sermon | Short ID | Website status |
| --- | --- | --- | --- |
| 2024-07-07 | Remnant - Pastor Doug Felts First Sermon | 2gvy7mm | New archive page needed |
| 2024-08-04 | Reaching out in Faith - The Woman Who Touched Jesus | 6kqyk2m | Existing page matched |
| 2024-08-11 | I Am The Resurrection & The Life - Story of Lazarus (Part 1) | 7yzsv94 | Existing page matched |
| 2024-08-25 | (1 + 1 = 2) Church Growth (Part 1) | ww2jzx8 | New archive page needed |
| 2024-08-28 | I Am The Resurrection & The Life - Story of Lazarus (Part 2) | qy3n25p | Existing page matched |
| 2024-09-08 | The Past - We Have Been Chosen by God | fkcmn7r | Existing page matched |
| 2024-09-15 | The Present - We Have Been Chosen By God | r87dtz6 | Existing page matched |
| 2024-09-22 | The Future - We Have Been Chosen By God | y6t7bfy | Existing page matched |
| 2024-09-29 | Little Is Much When God Is In It | pjk5qgh | New archive page needed |
| 2024-10-06 | Trusting God in Life's Battles (Part 1) | 6ymqkm5 | New archive page needed |
| 2024-10-13 | Trusting God in Life's Battles (Part 2) | 5h2y24q | New archive page needed |
| 2024-10-19 | Two Paths One Walk | 9dgk78m | New archive page needed |

## Integration work

Follow [MEDIA_UPLOAD_STRATEGY.md](MEDIA_UPLOAD_STRATEGY.md) for transfer verification, deployment exclusions, rollback, and the later YouTube transition.

1. Use `media-2024-manifest.json` as the verified import manifest. Keep large video/audio files outside Git.
2. Stage one copy of each recording under the manifest’s `/recordings/2024/{id}/` directory; retain MP3 and artwork.
3. Wire the six existing page IDs, add the other six archive pages, and include them in the sitemap/redirect inventory as appropriate. Confirm historical source slugs before claiming exact old-URL coverage for new pages.
4. Verify native video/audio playback and seeking, then stage media and pages on Hostinger. Check storage and bandwidth against the complete multi-year archive.
5. Enable production media mappings only when their files are reachable. Current site still shows restoration notices; nothing was uploaded or falsely marked playable by this inventory step.

Repeat verification with `node scripts/verify-media-downloads.mjs "A:/Sermon Recordings/2024"`. Detailed local checksum evidence is in `../media-inventory/verified-2024.json`.
