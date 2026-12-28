# Contributing to Larpees Central Hub

Keep pull requests small, focused, and easy to review. Describe which student or contributor problem your change solves.

## Local setup

Install [Bun](https://bun.com/docs/installation).

During the Phase 1 HTML prototype stage, open `mockups/larpees-cap-black.html`, `mockups/terms.html`, and `mockups/privacy.html` directly in your browser (or serve `mockups/` with a local static server).

Once the Next.js + TypeScript application is scaffolded in Phase 2:

```sh
bun install --frozen-lockfile
bun run dev
```

Configure your Git name and email before committing. Commit signing is optional; contributors do not need a GPG or SSH signing key to participate.

## Branches and commits

Start each feature or fix on its own branch from updated `main`:

```sh
git switch -c feature/short-description
```

Use short Conventional Commits messages (for example `feat: add ambag to tool catalog` or `fix: prevent filter overflow at 320px`). Keep unrelated changes in separate branches and pull requests.

## Pull request format

Follow [.github/pull_request_template.md](.github/pull_request_template.md):

1. **Summary:** Include a concise diff sketch, file tree, or short explanation of what changed.
2. **Evidence:** Show matching before-and-after checks or screenshots (report only checks you actually ran).
3. **Merge Danger:** State whether the change is a one-way or two-way door and describe its blast radius.

## Adding a new Larpees tool

When a new public Larpees tool is ready to list:
1. Add its SVG icon locally so no external image requests are needed.
2. Add one entry with its real live URL, GitHub repository URL, concise plain description, and category.
3. Verify keyboard navigation, category filtering, search filtering, and mobile layout at `320px`.
4. Update the Terms of use and Privacy notice if the hub links a new external service or changes data handling.

## Design and copy guardrails

Read [DESIGN.md](DESIGN.md) and [PRODUCT.md](PRODUCT.md) before changing UI or copy:

- Keep the pure black tactile aesthetic with zero `1px` container outlines and zero nested cards.
- Use the self-hosted `Onest` font only. Do not load Google Fonts or other third-party font CDNs.
- Avoid em dashes, monospace UI fonts, pill badge clusters, eyebrow labels, and fabricated metrics.
- Keep copy honest and plain. Do not claim official university affiliation.

## Checks before opening a PR

- Check desktop (`1440px`) and mobile (`320px` and `390px`) layouts for overflow and readable contrast.
- Verify keyboard tab order, visible focus outlines, and `prefers-reduced-motion: reduce`.
- Run `impeccable detect` on modified UI files and fix real findings.
- Run `git diff --check` to catch whitespace errors.
- Once Phase 2 Next.js is scaffolded, run `bun run check` and browser tests before pushing.
