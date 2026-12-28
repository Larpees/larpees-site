# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Phase 1 HTML/CSS prototype (`mockups/`), transitioning in Phase 2 to Next.js + React + TypeScript with Bun (static export to `out/` for GitHub Pages at `https://larpees.github.io/`).

## Users

Primary users are students arriving on phones or laptops to quickly find and open published Larpees web tools without logins or friction.

Secondary users are student developers and open-source contributors browsing Larpees repositories, reporting corrections, or sending pull requests on GitHub.

## Product Purpose

Larpees Central Hub serves as the practical directory and landing page for everything Larpees publishes: "The open-source corner for class projects, useful tools, and ideas that made it out of our group chat."

Success means a visitor immediately understands what Larpees builds, finds the right tool (starting with Localiento and Buklat), and opens it or its GitHub source in seconds.

## Positioning

An independent, student-built open-source hub from the Philippines. Every listed tool is free, account-free, open on GitHub, and focused on real student utility rather than SaaS marketing. Keep Larpees framed broadly rather than over-emphasizing one campus; mention Bulacan State University only where specific tool descriptions (such as Localiento) or legal independence notices require it.

## Operating Context

Visitors open the hub on mobile phones on the go and on desktop browsers while studying or coding. Contributors arrive from GitHub (`https://github.com/Larpees`) or cross-links inside Localiento and Buklat.

## Capabilities and Constraints

- **MVP catalog scope:** Feature **Localiento** and **Buklat** at launch, with underline category tabs (`All tools`, `Campus`, `Guides`) and a local filter input ready to scale cleanly as future tools ship.
- **Legal pages:** Provide dedicated **Terms of use** and **Privacy notice** pages linked from the footer, following Localiento's plain, transparent structure (GitHub Pages IP logging links, independent/unaffiliated status, `jeraldabihaypascual@gmail.com` contact with Gmail disclosure, and Philippines National Privacy Commission right-to-be-informed link).
- **Self-hosted assets:** Serve `Onest` (`woff2` + SIL OFL license) and all icons locally so zero visitor requests go to external font CDNs.
- **Technical constraints:** Fast static delivery with smooth, lightweight CSS motion and progressive blur-gradient scroll veils; zero fake metrics, unverified usage counts, or invented testimonials.
- **Repository & Anth setup:** Git repo initialized on `main` with PR-based workflow, Conventional Commits, optional commit signing (`big: no`), and Anth controller initialization deferred until Phase 2 Next.js check scripts exist.

## Brand Commitments

- **Name:** Larpees
- **GitHub Org Bio:** "The open-source corner for class projects, useful tools, and ideas that made it out of our group chat." (Philippines)
- **Voice:** Direct, honest, student-written, modern open-source clarity.
- **Visual Anchor (User-Pinned):** Pure black (`#050506`) Modern Tactile UI (Neo-Skeuomorphism) anchored to the official Larpees logo (tilted black three-peak geometric crown on a brushed metallic silver rounded square), inspired by Cap's airy single-column flow combined with Open Black List:
  - Real HD monochrome dark atmospheric hero backdrop (`hero-bg.jpg`) fading smoothly into `#050506`.
  - No `1px` outlines around containers; separate surfaces with soft elevation shadows, top specular catch-lights, recessed wells, and etched horizontal grooves.
  - Smooth GPU-composited entrance/scroll motion and progressive top blur-gradient scroll veil honoring `prefers-reduced-motion`.
- **Explicit Anti-Slop Rules (User-Pinned):**
  - Zero em dashes in UI copy, legal pages, or documentation.
  - Zero monospace fonts anywhere in the interface; use self-hosted `Onest` sans-serif.
  - Zero pill badges, tag clouds, pulsing status dots, eyebrow kickers, fake shortcut bars, or nested card containers.
  - Zero neon purple, violet, or cyan gradients.
- **Existing assets:**
  - Larpees crown logo (tilted black 3-peak crown on brushed silver rounded square)
  - Localiento icon (`../Localiento/public/icon.svg`), live at `https://larpees.github.io/Localiento/`, repo at `https://github.com/Larpees/Localiento`
  - Buklat icon (`../Buklat/assets/icon.svg`), live at `https://larpees.github.io/Buklat/`, repo at `https://github.com/Larpees/Buklat`

## Evidence on Hand

- **Larpees GitHub Org** (`https://github.com/Larpees`): Public repos `Buklat` (MIT, GitHub Pages live), `Localiento` (GitHub Pages live), and `campus-map-builder` (MIT).
- **Localiento** (`../Localiento/README.md`): Interactive schematic map of Bulacan State University's Sarmiento campus; room, building, bathroom, and floor search across 4 rotatable views; keyboard and touch support; no account required.
- **Buklat** (`../Buklat/README.md`): Student-written starter guide for incoming IT and Data Science students; Java setup, choosing a first language, fundamentals, IT vs. DS paths, resource shelf, and browser-local progress; no account required; MIT license.
- **Absences not to fabricate:** No user counts, GitHub star counts, uptime figures, student testimonials, or official university endorsements.

## Product Principles

1. **Tool launch first:** Shorten the path from landing to opening a Larpees tool or its source code.
2. **Utilitarian honesty:** State real capabilities, licenses, and privacy behavior plainly.
3. **Built to grow cleanly:** Feel complete with two tools today while scaling naturally to future Larpees releases.
4. **Fast, responsive, and accessible:** Work cleanly from `320px` phones to wide desktops with full keyboard support and zero tracking.

## Accessibility & Inclusion

Target WCAG 2.2 AA contrast across all text (including quiet metadata), `44px` minimum mobile touch targets, skip links, semantic landmarks, full keyboard focus rings, responsive reflow down to `320px`, and complete `prefers-reduced-motion: reduce` support.
