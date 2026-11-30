# Build and deployment rules

These rules describe the redesign on `main`. The approved continuity exception uses `continuity.config.mjs`, `dist-continuity/`, and **www.newlifecrc.org** on `continuity/current-site`. See [Git/deployment strategy](GIT_DEPLOYMENT_STRATEGY.md). Both sites use deliberate deployments; the redesign is a protected preview until its later launch.

- Production output must remain static and deploy from `dist/`.
- Hostinger should use Node 24, run `npm ci`, and run `npm run build` from `main`.
- Never configure Hostinger to serve the repository root once Astro source is committed.
- Source, internal documentation, Markdown drafts, and templates must not be part of the public artifact.
- Keep search indexing disabled until launch approval.
- Preserve the canonical host `https://www.newlifespring.org`.
- Do not change legacy-domain or email DNS records without a reviewed migration step.
- Do not add a server runtime, database, authentication, form handler, or Planning Center synchronization without a demonstrated requirement.

Before deployment:

```sh
npm ci
npm run build
npm run audit:brand
git diff --check
```

Verify `/`, `/brand/`, mobile navigation, canonical metadata, robots directives, and a representative interior route.

For a sitewide design change, `npm run audit:brand` verifies every generated route for shared tokens, header/footer presence, one H1, and prelaunch robots protection. Browser QA must still check horizontal overflow and interactions. Follow the full checklist in `DESIGN_SYSTEM.md`.
