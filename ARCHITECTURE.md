# Larpees Central Hub: Next.js + TypeScript Architecture

## 1. Stack and Deployment Model
- **Runtime and Package Manager:** Bun (`bun install`, `bun run dev`, `bun run build`)
- **Framework:** Next.js (App Router) + React + TypeScript (strict mode)
- **Delivery:** Static export (`output: "export"` in `next.config.ts`) writing static HTML, CSS, and JS to `out/` for direct deployment on GitHub Pages (`https://larpees.github.io/`), requiring no backend server or database.
- **Styling and Assets:** Plain CSS using the tokens and borderless Modern Tactile recipes defined in [DESIGN.md](DESIGN.md), self-hosted `Onest` variable `woff2` font (with SIL OFL 1.1 license), and optimized static hero backdrop (`hero-bg`). Zero external font CDN requests.

## 2. Directory Layout

```text
larpees.github.io/
├── PRODUCT.md                 # Confirmed product truth and constraints
├── DESIGN.md                  # Visual tokens, tactile surfaces, motion, and guardrails
├── ARCHITECTURE.md            # This technical plan
├── AGENTS.md                  # Project working agreement aligned with Anth
├── CONTRIBUTING.md            # Contributor setup, branches, PR format, and checks
├── LICENSE                    # MIT license
├── .github/
│   └── pull_request_template.md
├── mockups/                   # Phase 1 HTML/CSS prototypes (hub, terms, privacy)
├── next.config.ts             # output: "export", images: { unoptimized: true }
├── package.json               # Bun scripts (dev, build, check, test:browser)
├── tsconfig.json              # strict: true, path aliases (@/*)
├── public/
│   ├── .nojekyll              # Prevents GitHub Pages Jekyll processing
│   ├── fonts/
│   │   ├── onest-latin.woff2  # Self-hosted Onest variable font
│   │   └── onest-OFL.txt      # SIL OFL 1.1 license
│   ├── images/
│   │   └── hero-bg.jpg        # Atmospheric monochrome hero backdrop
│   └── icons/
│       ├── larpees.svg        # Official Larpees brushed-silver crown mark
│       ├── localiento.svg     # Localiento icon
│       └── buklat.svg         # Buklat icon
└── src/
    ├── app/
    │   ├── layout.tsx         # Metadata, self-hosted Onest, skip link, scroll veils
    │   ├── page.tsx           # Central landing hub (statically exported)
    │   ├── terms/page.tsx     # Terms of use route (/terms)
    │   ├── privacy/page.tsx   # Privacy notice route (/privacy)
    │   └── globals.css        # Reset, tokens, tactile surface recipes, motion rules
    ├── data/
    │   └── tools.ts           # Typed tool catalog (MVP: Localiento and Buklat)
    └── components/
        ├── SiteHeader.tsx     # Floating borderless obsidian bar + compact mobile bar
        ├── ToolDirectory.tsx  # Client island: sliding category tabs, search, Carousel/List view switcher
        ├── ToolRow.tsx        # Shared slide/row with animated tactile icon tile and actions
        ├── Principles.tsx     # Three plain columns below the showcase stage
        ├── ContributeBand.tsx # Centered GitHub participation close
        └── SiteFooter.tsx     # Four-column footer including Legal links
```

## 3. Data-Driven Tool Registry (`src/data/tools.ts`)

Adding a future Larpees tool (such as Ambag) requires adding one typed record and its local SVG icon, with no layout edits:

```ts
export type ToolStatus = "live" | "in-development" | "archived";
export type ToolCategory = "campus" | "guides" | "org-tools";

export interface LarpeesTool {
  slug: string;
  name: string;
  summary: string;
  metaLine: string;
  category: ToolCategory;
  status: ToolStatus;
  liveUrl: string;
  repoUrl: string;
  iconPath: string;
  keywords: readonly string[];
}
```

### MVP Seed Entries
1. **Localiento** (`campus`, `live`)
   - Live: `https://larpees.github.io/Localiento/`
   - Repo: `https://github.com/Larpees/Localiento`
2. **Buklat** (`guides`, `live`)
   - Live: `https://larpees.github.io/Buklat/`
   - Repo: `https://github.com/Larpees/Buklat`

## 4. Interactive, Responsive, and Motion Behavior
- **Scaling:** Category tabs (`All tools`, `Campus`, `Guides`) and the recessed filter input stay clean for two tools today and scale automatically as new categories or tools are added.
- **Zero-JS fallback:** `page.tsx` renders the full directory statically, and scroll-reveal sections remain visible by default without JavaScript.
- **Motion and reduced motion:** GPU-composited transitions (`transform`, `opacity`, `filter`, `background-color`, `box-shadow`), `0.96` tactile press scale (`150ms ease-out`), gliding tab indicator (`350ms cubic-bezier(0.2, 0, 0, 1)`), and top progressive blur-gradient scroll veil, all gated cleanly by `prefers-reduced-motion: reduce`.
- **Responsive reflow:** Compact floating header (`Larpees` left, `Tools` + `GitHub` right), `44px` minimum touch targets, stacked tool rows, and zero horizontal overflow down to `320px`.

## 5. Quality, CI, and Anth Verification
- `bun run check`: `tsc --noEmit` + `next build` (static export validation).
- Playwright browser checks: `320px`, `390px`, `768px`, and `1440px` layouts, zero horizontal overflow, keyboard focus navigation, filter behavior, legal route links, and reduced-motion verification.
- `impeccable detect` against the built static pages.
- Once Phase 2 scripts exist, run `bun anth.mjs init --project . --dry-run` from the Anth checkout to generate and review `.anth-project.json`.
- `.github/workflows/pages.yml` builds `out/` with Bun and deploys to GitHub Pages on merge to `main`.
