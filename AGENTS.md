# Working on Larpees Central Hub

Larpees Central Hub (`larpees.github.io`) is the open-source landing page and tool directory for projects published by Larpees. Keep copy direct, practical, and free of em dashes or marketing fluff.

## Read the relevant context

- Product truth and scope: [PRODUCT.md](PRODUCT.md)
- Visual tokens, tactile depth, motion, and anti-slop rules: [DESIGN.md](DESIGN.md)
- Next.js + TypeScript + Bun architecture plan: [ARCHITECTURE.md](ARCHITECTURE.md)
- Contributor workflow and checks: [CONTRIBUTING.md](CONTRIBUTING.md)

## Architecture and stack

- **Phase 1 (current):** Self-contained static HTML and CSS prototypes under `mockups/` (`larpees-cap-black.html`, `terms.html`, `privacy.html`, `styles.css`, self-hosted `Onest` font, and `hero-bg.jpg`) validating visual craft, legal pages, motion, and responsiveness before framework scaffolding.
- **Phase 2 (planned):** Next.js (App Router) + React + TypeScript + Bun configured with `output: "export"` to deploy static output (`out/`) on GitHub Pages, backed by a typed tool catalog (`src/data/tools.ts`).
- Keep `Onest` self-hosted so zero visitor requests go to external font CDNs.

## Commands

Phase 1 (HTML validation):
- Run `impeccable detect mockups/larpees-cap-black.html mockups/terms.html mockups/privacy.html` to verify zero design anti-patterns.
- Run `git diff --check` before staging documentation or HTML edits.

Phase 2 (Next.js + Bun, once scaffolded):
- `bun install --frozen-lockfile`
- `bun run dev`
- `bun run check` (`tsc --noEmit` and `next build`)
- Playwright browser checks covering `320px` and `1440px` layouts, keyboard focus, filtering, and reduced-motion behavior.
- Once Phase 2 scripts exist, run `bun anth.mjs init --project . --dry-run` from the Anth checkout to create and review `.anth-project.json`.

## GitHub workflow

- Default integration branch: `main`.
- Feature and fix branch prefixes: `feature/` (or `feat/`) and `fix/`.
- Branch scope: one feature or fix per branch and pull request. Preserve unrelated user edits.
- Commit format: Conventional Commits.
- Project identified as big: no.
- Signed commits required: no (commit signing is optional so student contributors do not need a signing key; preserve the developer's local signing preference if already enabled).
- Required PR format: use [.github/pull_request_template.md](.github/pull_request_template.md) (Summary, Evidence, Merge Danger). Report only checks actually run.
- Publishing, pushing, opening PRs, or merging requires explicit authorization from the maintainer.

## Design, copy, and legal conventions

- Follow [DESIGN.md](DESIGN.md) strictly: borderless Modern Tactile surfaces, no `1px` container outlines, no monospace fonts, no pill badges or eyebrow kickers, no nested cards, and WCAG 2.2 AA contrast.
- Never use em dashes in UI copy, legal pages, or repository documentation.
- Keep Larpees framed broadly as a student open-source collective. Mention Bulacan State University only where factually needed (such as Localiento's campus map description or legal independence disclaimers).
- Keep [terms.html](mockups/terms.html) and [privacy.html](mockups/privacy.html) (and later `/terms` and `/privacy` routes) truthful to actual behavior. Any change to fonts, analytics, cookies, browser storage, hosting, or contact handling must update the privacy notice in the same change.
- Never commit secrets, personal credentials, local caches, or generated build outputs (`out/`, `.next/`, `node_modules/`).
