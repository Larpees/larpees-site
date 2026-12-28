# Working on Larpees Central Hub

Larpees Central Hub (`larpees.github.io`) is the open-source landing page and tool directory for projects published by Larpees. Keep copy direct, practical, and free of em dashes or marketing fluff.

## Read the relevant context

- Product truth and scope: [PRODUCT.md](PRODUCT.md)
- Visual tokens, tactile depth, motion, and anti-slop rules: [DESIGN.md](DESIGN.md)
- Next.js + TypeScript + Bun architecture plan: [ARCHITECTURE.md](ARCHITECTURE.md)
- Contributor workflow and checks: [CONTRIBUTING.md](CONTRIBUTING.md)

## Architecture and stack

- **Application:** Next.js 15 (App Router) + React 19 + TypeScript (strict mode) + Bun configured with `output: "export"` and `trailingSlash: true` to emit static output (`out/`) ready for GitHub Pages (`https://larpees.github.io/`).
- **Catalog:** All published tools live in `src/data/tools.ts`. Routes include `/`, `/terms/`, and `/privacy/`.
- Keep `Onest` (`public/fonts/onest-latin.woff2`) and `hero-bg.jpg` self-hosted so zero visitor requests go to external font CDNs.

## Commands

- `bun install --frozen-lockfile`
- `bun run dev`
- `bun run typecheck` (`tsc --noEmit`)
- `bun run build` (`next build` static export to `out/`)
- `bun run check` (`bun run typecheck && bun run build`)
- `bun run serve:out` (local static preview of `out/` on `http://127.0.0.1:4178/`)
- `bun run test:browser` (Playwright Chrome regression suite against `out/` covering desktop `1440px`, mobile `320px`, deliberate-scroll carousel centering, filters, reduced motion, and legal routes)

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
- Keep [src/app/terms/page.tsx](src/app/terms/page.tsx) and [src/app/privacy/page.tsx](src/app/privacy/page.tsx) truthful to actual behavior. Any change to fonts, analytics, cookies, browser storage, hosting, or contact handling must update the privacy notice in the same change.
- Never commit secrets, personal credentials, local caches, or generated build outputs (`out/`, `.next/`, `node_modules/`).
