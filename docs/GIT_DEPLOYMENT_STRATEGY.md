# Repository and deployment strategy

Effective November 29, 2026. One repository: `pbrentyoung1/newlife`.

| Branch | Purpose | Target | Build output |
| --- | --- | --- | --- |
| `continuity/current-site` | Temporary production clone | `https://www.newlifecrc.org` | `dist-continuity/` |
| `main` | Redesign development; future production | `https://www.newlifespring.org` protected preview | `dist/` |
| `fix/continuity-*` | Bounded clone changes | Local review; merge to continuity | `dist-continuity/` |
| `feature/redesign-*` | Bounded redesign changes | Local review; merge to main | `dist/` |

## Local worktrees

- Clone: `C:/Users/pbren/Downloads/branding guides/newlife-continuity/site`
- Redesign: `C:/Users/pbren/Downloads/branding guides/newlife-continuity/redesign`

These are separate working folders sharing Git history. Use `git worktree list` and `git status -sb` before editing/building. Each has its own dependency installation and output; never reuse the other folder's build directory. As of November 30, the preserved public-site source is tracked at `continuity/source-capture/`; a fresh checkout no longer needs the original sibling capture folder. Never publish that source directory; deploy only `dist-continuity/`.

`main` was verified at `02849c0` before this strategy change. Existing `codex/sermon-library-staging` and `codex/staging-sermon-admin` branches contain independent staging work and remain intact. Do not merge them blindly or assume they are production-ready.

## Changes and synchronization

Start feature branches from the intended base. Review the diff, run appropriate checks, and merge only into that base. Share content corrections or metadata by small reviewed commits/cherry-picks; do not merge the whole continuity branch into main. Keep this strategy document consistent in both branches. No history rewrites or force pushes are required.

Track source, site assets, sermon metadata, checksums, and media mappings. Keep video/audio binaries, downloaded raw metadata, credentials, and staging bundles outside Git. Small intentional site artwork may be committed. Source recordings remain in `A:/Sermon Recordings` and independent backups.

Media strategy: serve local recordings initially, then switch each sermon to a verified YouTube embed while retaining its public URL, metadata, and artwork. Remove only the hosted video copy after successful replacement; retain original archive backups. The current import manifest is preparation, not proof of hosted playback.

## Deliberate deployment and rollback

Automatic deploys should stay off during the migration. This document does not configure Hostinger branch bindings or GitHub branch-protection rules. Verify those settings in the services before enabling automation.

1. Confirm target branch, clean working tree, and deployment hostname.
2. Build from that checkout with a compatible Node version (bundled Node 24 works). Clone: `npm run continuity:build`; run `npm run continuity:prepare` first only when regenerating captured content. Redesign: `npm ci`, `npm run build`, and the repository's relevant checks.
3. Clone preview defaults to `launchApproved: false`. For the approved public launch, set it true, commit, regenerate, rebuild, audit, and package. Verify index/follow and robots Allow before uploading. Keep redesign indexing disabled and configure access protection in Hostinger.
4. Package from the exact clean commit; retain ZIP and SHA-256 manifest outside Git. Upload only the target build output, including `.htaccess`. Back up the previous hosted files first. Upload recordings separately; never use Git for video delivery.
5. After verifying the deployed result, create an annotated tag such as `continuity/release-20261202-01` or `redesign/release-YYYYMMDD-NN`. Push the tag and record hostname, commit, artifact checksum, release time, and verification results in `docs/DEPLOYMENTS.md`.
6. Roll back using the previous known-good artifact or rebuild its release tag. Restore corresponding media mappings without deleting archive originals. DNS rollback is useful only while the previous host remains available; Subsplash will shut down December 3.

Do not create a deployment record or release tag that claims an unperformed deployment. No deployment automation or production release is established by this documentation change.

## Later domain migration

Finish and review the redesign first. Prepare redirects using the final new URL map; replace the old-domain clone with those redirects only at approved cutover. Update canonicals/sitemap, enable indexing, and perform Search Console Change of Address then. Preserve the final clone tag and keep old-domain HTTPS/redirect hosting for at least a year, preferably indefinitely. Until then, newlifecrc.org serves pages directly and no Change of Address is submitted.
