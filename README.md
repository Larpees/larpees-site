# Larpees

The open-source corner for class projects, useful tools, and ideas that made it out of our group chat.

Larpees Central Hub is the landing page and directory for published Larpees web tools. It is built with Next.js, React, TypeScript, and Bun as a static export for GitHub Pages (`https://larpees.github.io/larpees-site/`).

## Published tools

- **Localiento**: Independent schematic map of Bulacan State University's Sarmiento campus with building, room, bathroom, and floor search across four rotatable views. ([Live](https://larpees.github.io/Localiento/) | [Source](https://github.com/Larpees/Localiento))
- **Buklat**: Student-written starter guide for incoming IT and Data Science students with Java setup steps, fundamentals, and browser-saved checklists. ([Live](https://larpees.github.io/Buklat/) | [Source](https://github.com/Larpees/Buklat))

## Run locally

Install [Bun](https://bun.com/docs/installation), then from this folder:

```sh
bun install --frozen-lockfile
bun run dev
```

To build and preview the static export locally:

```sh
bun run check
bun run serve:out
```

Open `http://127.0.0.1:4178/` to view the exported site, including `/terms/` and `/privacy/`.

## Checks

```sh
bun run check
bun run test:browser
```

- `bun run check` runs strict TypeScript checking (`tsc --noEmit`) and builds the static export to `out/`.
- `bun run test:browser` runs Playwright Chromium tests against `out/` covering desktop (`1440px`) and mobile (`320px`) layouts, carousel deliberate-scroll centering, category and search filtering, reduced motion, self-hosted assets, and legal routes.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, branch naming, pull request format, and design guardrails. Visual tokens and motion rules are documented in [DESIGN.md](DESIGN.md).

## License and notices

This project's source code is released under the [MIT License](LICENSE). The self-hosted Onest typeface uses the SIL Open Font License 1.1 (`public/fonts/onest-OFL.txt`).

Larpees is an independent student project in the Philippines and is unaffiliated with any university. See the Terms of use (`/terms/`) and Privacy notice (`/privacy/`) for details.
