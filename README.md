# New Life Spring website

## Active deployment plan

**Continuing on another computer? Start with [the November 30 handoff](docs/HANDOFF.md).** It includes setup, current deployment status, recordings upload paths, and remaining launch work.

The temporary clone on `continuity/current-site` serves **www.newlifecrc.org** (`dist-continuity/`). The redesign on `main` stays at **www.newlifespring.org** as a protected preview (`dist/`). Use separate worktrees and deliberate deployments. See [Git/deployment strategy](docs/GIT_DEPLOYMENT_STRATEGY.md), [deployment ledger](docs/DEPLOYMENTS.md), and [clone Hostinger checklist](continuity/HOSTINGER_CHECKLIST.md).

The stack and commands below describe the redesign. They must not be used to publish the clone.

Mission-facing public website for New Life Christian Reformed Church in Spring, Texas.

## Stack

- Astro, static output
- TypeScript strict mode
- Tailwind utilities plus semantic CSS custom properties
- Markdown content collections with typed frontmatter
- Explicit JSON publication indexes
- Hostinger deployment from the `main` branch

## Commands

```sh
npm install
npm run dev
npm run build
npm run preview
npm run audit:brand
```

The production artifact is `dist/`. Hostinger must be configured to build the repository and publish only that directory.

## Important routes

- `/` — mission-facing homepage
- `/brand/` — living production design-system reference
- `/branding/` — compatibility route for the original reference URL

Search indexing is intentionally disabled until launch approval.

## Source of truth

- Design changes: `src/data/designSystem.ts`
- Church/site facts: `src/data/site.ts`
- Navigation: `src/data/navigation.ts`
- Production icons: direct imports from `@lucide/astro/icons/*`
- External destinations: `src/data/destinations.ts`
- Hero themes: `src/data/heroGallery.ts`
- Interior page vocabulary and scope: `src/data/pages.ts`
- Durable editorial content: `src/content/`
- Publication/order: `src/content-indexes/`

Start with `docs/DESIGN_SYSTEM.md`, then see the remaining `docs/` before changing architecture, content workflows, or deployment behavior.
