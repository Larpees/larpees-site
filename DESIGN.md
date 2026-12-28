# Design System: Larpees Central Hub

This document records the confirmed visual language, design tokens, motion grammar, responsive behavior, and anti-slop guardrails for `larpees.github.io`.

## 1. Visual Philosophy

**Modern Tactile UI (Neo-Skeuomorphism) in Pure Black and Brushed Silver.**

- **Structural rhythm:** Airy, centered single-column flow inspired by Cap (`cap.so`), anchoring **Open Black List** inside the primary showcase stage.
- **Borderless surface depth:** Do not draw `1px solid` outlines around containers, headers, buttons, or inputs. Separate surfaces with soft luminance steps, grounded elevation shadows, subtle top specular catch-lights, recessed input wells, and whisper-soft etched horizontal grooves.
- **Atmospheric hero backdrop:** Full-bleed monochrome dark storm-cloud image (`hero-bg.jpg`) behind the top nav and hero, fading cleanly into solid `#050506` with no visible horizontal seam.
- **Brand anchor:** The official Larpees mark (tilted black three-peak geometric crown on a brushed metallic silver rounded square) sets the obsidian-and-silver material tone. Existing sibling app icons (Localiento and Buklat) sit inside matching tactile rounded-square tiles with a soft top specular sheen and contact shadow.

## 2. Color Tokens

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#050506` | Base obsidian canvas and bottom vignette target |
| `--ink` | `#ffffff` | Primary headings, active tabs, and brand wordmark |
| `--body` | `#c0c0ca` | Primary tool descriptions and legal prose (WCAG AAA on `#050506`) |
| `--muted` | `#a6a6b2` | Secondary navigation, footer links, principle text (WCAG AA+) |
| `--quiet` | `#90909c` | Timestamps, helper metadata, input placeholders (WCAG AA > 5.8:1 on `#050506` and `#08080b`) |

### Metallic Crown Gradient (SVG)
- Linear diagonal gradient (`0% #ffffff`, `38% #9ca3af`, `68% #f4f4f5`, `100% #6b7280`) behind solid `#000000` crown geometry rotated `18deg`.

## 3. Tactile Surface Recipes

- **Floating header:** `linear-gradient(180deg, rgba(28, 28, 34, 0.88) 0%, rgba(13, 13, 17, 0.94) 100%)` with top shine `inset 0 1px 0 rgba(255, 255, 255, 0.14)`, bottom depth `inset 0 -1px 0 rgba(0, 0, 0, 0.7)`, and `0 20px 48px rgba(0, 0, 0, 0.65)`.
- **Individual project containers (no outer wrapper shell):** Category tabs, recessed search input, and the recessed tactile Carousel/List view switcher sit cleanly on `#050506`, while each published project gets its own borderless machined-obsidian container (`linear-gradient(180deg, #141419 0%, #0b0b0f 45%, #09090c 100%)`, `border-radius: 22px`, top specular shine `inset 0 1px 0 rgba(255, 255, 255, 0.14)`, grounded elevation shadow `0 24px 64px rgba(0, 0, 0, 0.8)`).
- **Recessed search input:** `#050507`, `border: 0`, `box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.92), inset 0 -1px 0 rgba(255, 255, 255, 0.08)`.
- **Primary tactile button:** `linear-gradient(180deg, #ffffff 0%, #dcdce3 100%)`, `#060608` ink, `inset 0 1.5px 0 #ffffff`, `inset 0 -2px 3px rgba(0, 0, 0, 0.14)`, elevation shadow `0 10px 26px rgba(0, 0, 0, 0.62)`.
- **Secondary tactile button:** `linear-gradient(180deg, #212128 0%, #121216 100%)`, `#f4f4f6` ink, `inset 0 1px 0 rgba(255, 255, 255, 0.16)`, `inset 0 -1.5px 2px rgba(0, 0, 0, 0.72)`.
- **App icon tile (`.icon-tile`):** `border-radius: 22%`, soft top specular sheen overlay (`linear-gradient(180deg, rgba(255, 255, 255, 0.24) 0%, transparent 58%, rgba(0, 0, 0, 0.18) 100%)`) and grounded contact shadow (`0 12px 26px rgba(0, 0, 0, 0.72)`).
- **Etched light groove (`.groove`):** `height: 1px`, fading horizontal white gradient (`transparent -> rgba(255, 255, 255, 0.10) -> transparent`).

## 4. Typography

- **Font family:** Self-hosted variable `Onest` (`weights 400..700`, `woff2`, SIL OFL 1.1). Zero external font CDN requests so the privacy notice remains truthful.
- **No monospace fonts:** Use weight, scale, and opacity contrast in `Onest` rather than monospace developer labels.
- **Type scale:**
  - Hero `h1`: `clamp(36px, 5.4vw, 64px)`, weight `700`, tracking `-0.042em`, line-height `1.05`
  - Legal page `h1`: `clamp(32px, 4.4vw, 48px)`, weight `700`, tracking `-0.042em`
  - Tool title `h2`: `24px` (`21px` on mobile), weight `600`, tracking `-0.03em`
  - Section heading: `clamp(28px, 3.6vw, 42px)`, weight `700`, tracking `-0.035em`
  - Body text: `15.5px` to `16.5px`, line-height `1.58` to `1.68`
  - Quiet metadata: `13.5px` to `14px`, color `--quiet`

## 5. Motion and Blur Gradient Scroll

All motion follows `better-motion` principles and uses GPU-composited properties only (`transform`, `opacity`, `filter`, `background-color`, `box-shadow`). Never write `transition: all`.

- **Top and bottom blur gradient scroll veils:** Fixed `104px` top edge veil (`backdrop-filter: blur(10px)` + vertical `mask-image`) sitting strictly below the `z-index: 40` floating header so scrolling content softens gently beneath a razor-sharp nav bar, paired with a `72px` bottom progressive blur fade (`backdrop-filter: blur(8px)`).
- **Hero entrance stagger:** Five semantic chunks staggered `100ms` apart (`0ms`, `100ms`, `200ms`, `300ms`, `380ms`), each entering from `opacity: 0`, `blur(4px)`, `translateY(12px)` over `300ms ease-out`.
- **Scroll-triggered reveals:** Below-the-fold sections reveal once via `IntersectionObserver` (`350ms cubic-bezier(0.2, 0, 0, 1)`), remaining visible by default when JavaScript is unavailable.
- **Interactive micro-motion:**
  - Button press scales to `0.96` over `150ms ease-out` (`:not(:disabled):active`).
  - Category tab underline indicator glides via `transform` (`translateX` + `scaleX`) over `350ms cubic-bezier(0.2, 0, 0, 1)`.
  - Project logo hover and focus transitions (`300ms` to `520ms cubic-bezier(0.2, 0, 0, 1)`, retargetable transitions instead of `:hover` keyframes): `-4px` lift + `1.03` scale, grounded shadow expansion, angled specular sheen sweep across `.icon-tile::before`, Localiento compass gear (`+14deg`) and needle (`-26deg`) settling around `(96, 70)`, and Buklat open book tilt (`-3.5deg`) with gentle ribbon shift (`+4px, -2px`).
  - Carousel controls: center-frontline spotlight layout (`392x392px` squarish individual containers; active center card at `scale(1)` and `opacity: 1` with stronger top specular shine and grounded shadow, flanking left and right cards recessed at `scale(0.91)` and `opacity: 0.46`) inside a seamless infinite horizontal track with soft left/right edge fade masks, clicking any side card glides it to center, gentle continuous drift (pausing on hover, focus, or touch, with explicit Pause/Play button and disabled under `prefers-reduced-motion: reduce`), tactile `44px` Prev/Next buttons, keyboard Left/Right arrow navigation, clickable progress indicators, and one-click switch to List view.
  - High-frequency row hovers transition `background-color` and `box-shadow` in `150ms ease-out`.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scrolling, keyframe entrances, scroll reveals, button press scaling, and transitions.

## 6. Responsive Layout Rules

- **Breakpoints:** Desktop (`1060px` max container), Tablet/Mobile (`<= 820px`), Compact Phone (`<= 420px`, tested down to `320px`).
- **Mobile header (`<= 820px`):** Compact floating bar showing the Larpees logo on the left and a `Tools` jump link plus `GitHub` primary action on the right, all with at least `44px` touch target height.
- **Mobile directory rows:** Icon (`54px`) + title/description stack cleanly over full-width `Open` and `Source` actions; search input expands to `100%` width; zero horizontal overflow at `320px`.

## 7. Explicit Guardrails (Never Introduce)

- Zero em dashes in UI copy, legal pages, or documentation.
- Zero monospace typefaces anywhere in the UI.
- Zero pill badges, tag clouds, pulsing status dots, eyebrow kickers, fake shortcut badges, or nested card boxes.
- Zero neon purple, violet, or cyan gradients.
- Zero fabricated metrics, usage counts, testimonials, or university endorsements.

## 8. Verification Bar

Before shipping UI changes, verify:
1. `impeccable detect` returns zero findings on modified pages.
2. Desktop (`1440px`), tablet (`768px`), and compact phone (`320px`) views render with zero horizontal overflow, readable contrast (WCAG 2.2 AA), and working keyboard focus rings.
3. `prefers-reduced-motion: reduce` keeps all content visible with zero jarring movement.
4. Privacy notice matches actual network requests and local storage behavior.
