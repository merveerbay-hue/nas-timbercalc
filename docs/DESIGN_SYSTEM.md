# Design system

Source of truth: `brand/tokens/tokens.json` (mirrored in `brand/tokens/tokens.css` and the
Tailwind 4 `@theme` block in `src/app/globals.css`). Change a token in all three places.

## Tokens

**Colour** — see [BRAND_GUIDELINES](BRAND_GUIDELINES.md#colour). Tailwind classes: `bg-paper`,
`text-espresso`, `text-muted`, `bg-linen`, `bg-soil`, `border-stone`, `text-oak-ink`, …

**Type scale** (fluid `clamp()`):

| Token | Range | Use |
| --- | --- | --- |
| `text-display` | 52 → 120 px | Homepage hero, collection title |
| `text-hero` | 46 → 96 px | Page heroes |
| `text-h2` | 36 → 64 px | Section headlines |
| `text-h3` | 26 → 40 px | Sub-sections, pull quotes |
| `text-product` | 24 → 34 px | Product names |
| `text-body` | 16 → 18 px | Body copy, line-height 1.65, max 68ch |
| `text-ui` | 14 px | UI text |
| `text-label` | 12 px | Uppercase labels — the smallest size used anywhere |

**Spacing** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192 px. Sections breathe: 80–128 px
vertical on mobile, 112–192 px on desktop.

**Radius** 0 or 1–2 px. No pills, no rounded cards.

**Motion** `ease-out-quint cubic-bezier(.22,1,.36,1)`, `ease-in-out-cg cubic-bezier(.65,0,.35,1)`;
durations 160 / 280 / 600 / 900 ms.

## Grid

`.grid-editorial`: 4 columns (< 768 px) → 8 (≥ 768) → 12 (≥ 1024). Gutter
`clamp(1rem, 2.4vw, 2.5rem)`; container max 1680 px (`.container-cg`). Editorial layouts use
deliberate asymmetry (e.g. 7 + 4 offset columns) rather than centred blocks.

Breakpoints verified: 390, 768, 1440, 1920 px.

## Components

| Component | File | Notes |
| --- | --- | --- |
| Buttons `.btn` + `-solid / -light / -ghost / -ghost-light` | `globals.css` | Rectangular, 48 px min height, uppercase label |
| Links `.link-cg`, `.link-quiet` | `globals.css` | Hairline underline that draws / retracts |
| Field `.field` | `globals.css` | Underline input, `aria-invalid` styling |
| Label `.label`, Kicker | `ui/Kicker.tsx` | Numbered section marker (`01 — Collection`) |
| Media / MaterialTexture | `ui/Media.tsx` | Placeholder or image/video; shot notes in mode A only |
| Logo (Wordmark, Monogram, PrimaryLogo) | `ui/Logo.tsx` | Derived PNGs only |
| Icon | `ui/Icon.tsx` | 1.25 px stroke line icons, 20–22 px |
| Header + mega menu + mobile dialog | `layout/Header.tsx` | Transparent over home hero, solid on scroll |
| Bag drawer, search overlay | `layout/BagDrawer.tsx`, `SearchOverlay.tsx` | Native `<dialog>` (focus trap, Esc, backdrop) |
| Product card, grid, filters, quick view | `shop/ProductGrid.tsx` | URL-synced filters, sort, 2/3/4 column views |
| Gallery + fullscreen viewer | `shop/Gallery.tsx` | Swipe on mobile, zoom, keyboard arrows |
| Purchase panel | `shop/PurchasePanel.tsx` | States: unavailable / waitlist / test bag; sticky bar on mobile |
| FOLD viewer | `shop/FoldViewer.tsx` | Two-state schematic, no mechanism geometry |
| Forms | `shop/NewsletterForm.tsx`, `TradeForm.tsx` | Server actions, inline errors, honeypot |

## States

Every interactive element has hover, `:focus-visible` (2 px outline, 3 px offset), active and
disabled states. Purchase-related states are driven by `lib/lifecycle.ts`, never by ad-hoc flags.

## Accessibility rules (WCAG 2.2 AA)

- Text contrast ≥ 4.5:1 (large ≥ 3:1). Accent colours are not used for small text; use `*-ink` variants.
- Minimum text size 12 px; touch targets ≥ 44 × 44 px.
- Skip link, landmark structure, one `h1` per page, sequential headings.
- All overlays are native `<dialog>`; focus returns to the trigger.
- `prefers-reduced-motion`: reveals and transitions are disabled; content is visible without JS.
- Placeholder captions inside labelled links/buttons are `aria-hidden` to keep accessible names matching.

## Motion principles

Slow, physical, sparing. Scroll reveals (fade + 20 px rise; images unmask from 6 % inset) via one
`IntersectionObserver` (`ui/Reveal.tsx`). Only `opacity`, `transform` and `clip-path` animate.
No parallax on text, no autoplaying sound, no scroll-jacking.

## Scroll scenes (home page)

The home page is told as ten scroll scenes. The motion vocabulary (sticky film, hairline grid, stacking cards, line-by-line principles) follows a reference studied for pacing only; code, copy, imagery and colours are our own.

- **Runtime**: `components/motion/Scenes.tsx` — one rAF-throttled scroll listener writes CSS variables: `--p` (0→1) on `[data-scene]` (progress through a tall sticky section) and `[data-inview]` (progress across the viewport), `data-step` when `data-steps` is set, and `--cover` on each `[data-stack] > *` (how far the next card has covered it). All visual work is CSS `transform`/`opacity` driven by those variables. Adds `scenes-ready` to `<html>`.
- **Easing**: `--ease-expo` `cubic-bezier(0.16,1,0.3,1)` for reveals and scenes; `--ease-spring` `cubic-bezier(0.16,1.08,0.38,0.98)` for small toggles; page enter is a 1 s opacity fade (`app/[locale]/template.tsx`).
- **Text**: `SplitText` masks each word and rises it (`mode="load"` on the hero, `mode="reveal"` on section headlines). Screen readers get the whole sentence once (sr-only copy; the split copy is `aria-hidden`).
- **Scenes**: 1 hero film settles from 110 % · 2 hairline grid, FOLD's three states crossfade while caption cards travel through the cells · 3 signature film, then step cards stack and recede · 4 ROOTS card, picture grows · 5 material library · 6 philosophy, headline yields to principles line by line · 7 rituals · 8 journal carousel (keyboard arrows + buttons) · 9 FAQ with numbered accordion (grid-rows transition, `inert` when closed) · 10 waiting-list split.
- **Fallbacks**: without JS every scene renders as static, readable content (state 0 visible, principles stacked). `prefers-reduced-motion` removes all scene transforms and word animation.
- FOLD is shown only through the existing schematic and placeholder media; the mechanism is never drawn or animated.
