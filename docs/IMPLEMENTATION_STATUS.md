# Implementation status

_Last updated: 2026-12-02 · Operating mode: **A (private development)**_

## Summary

The complete storefront and editorial experience is implemented against mock content and a mock
commerce adapter. It is private, not deployed, not indexed and cannot take orders or payments.

## Built

| Area | State |
| --- | --- |
| Brand asset system (logo derivation, favicon, social, engraving), tokens | Done — vector logo pending |
| Design system (tokens, grid, buttons, links, fields, labels, media, icons) | Done |
| Homepage, 10 chapters | Done |
| Header, mega menus, mobile menu, footer, locale switcher | Done |
| Shop: filters (family, material, function, availability), sort, 2/3/4 views, quick view, filter drawer | Done |
| Collection page (ROOTS) | Done |
| Product detail: gallery + fullscreen/zoom, purchase panel (state-driven), accordions, related, waitlist | Done |
| FOLD signature template: 9-chapter story, two-state schematic viewer (no mechanism) | Done |
| Shop the Ritual | Done |
| Search overlay (instant, diacritic-insensitive) + search page | Done |
| Bag drawer + bag page; wishlist; account placeholder | Done (local storage) |
| Checkout page (explains hosted checkout; disabled) | Done |
| Philosophy, Materials (+6), Journal (+7), Care (+5), Trade (+form), Contact, Legal (4 placeholders), 404 | Done |
| i18n en / tr / de with fallback; markets & currencies model | Done — de partial |
| Operating modes A/B/C, basic auth, noindex, robots, sitemap | Done |
| Commerce adapter (mock + Shopify stub), CMS repository (mock) | Done |
| SEO metadata, hreflang, JSON-LD (Organization, Breadcrumb, Article) | Done |
| Server actions (newsletter, trade) with validation, honeypot, rate limit | Done (mock — nothing stored or sent) |

- Home page rebuilt as ten scroll scenes (sticky hero film, hairline grid scene, stacking step cards, philosophy lines, journal carousel, FAQ accordion) — see DESIGN_SYSTEM.md › Scroll scenes. Verified: no console errors, no horizontal overflow at 1440/390, axe 0 violations on 9 pages.

- Web palette and type changed to a two-cream / ink / earth-tone palette with EB Garamond throughout; header and menu rebuilt (two-row desktop header with drop-down panels, six-dot mobile menu with sliding sub-menus) — see BRAND_GUIDELINES.md › Colour, Typography, Menu. Logo files keep their original colour.

- Admin panel at `/admin` (Turkish UI): edit products, journal articles and upload images by shot ID with a concept-image label; separate login, history snapshots, no delete — see ADMIN_PANEL.md. Verified end to end (login, wrong password, edit → site updates, upload incl. rejected file, logout) and axe 0 violations on all admin pages.

## Mocked / placeholder

- All product, editorial and market content (`src/content/`) — to move to the CMS.
- All photography and video — procedural material placeholders with shot IDs.
- 14 named ROOTS concept objects with full draft stories (en/tr/de) but no prices; the bag can
  therefore not be filled in mode A until a product is priced (template fixtures removed).
- Newsletter, waiting list and trade forms validate but store nothing.
- Legal pages are placeholders (`legalReviewed: false`).
- Commerce: no backend connected; checkout returns `disabled`.

## Pending external dependencies

1. Professional vectorization of the approved logo.
2. FOLD prototype validation (dimensions, mechanism, load, finish, cutting use) → specs `verified`.
3. Photography and film per [PHOTOGRAPHY_SHOT_LIST](PHOTOGRAPHY_SHOT_LIST.md).
4. Legal entity per market; legal review of all policies.
5. Commerce platform decision and verification of Shopify Payments / gateway eligibility.
6. Brand approval of copy; professional tr/de review; philosophy page translations.
7. Newsletter provider, hosting account, shared rate-limit store.

## QA results (mode A production build)

| Check | Result |
| --- | --- |
| `npm run lint` | Pass, 0 warnings |
| `npm run typecheck` | Pass (strict) |
| `npm test` | 6 / 6 pass |
| `next build` | Pass |
| Routes | All listed routes 200; unknown routes 404 |
| Mode A auth | 401 without credentials, 200 with |
| noindex | `X-Robots-Tag` header + robots meta + `robots.txt Disallow: /` + empty sitemap |
| Mode B | No auth, fixtures 404 and hidden from shop, noindex still on, empty sitemap |
| Responsive | Screenshots at 390, 768, 1440, 1920 — no horizontal overflow |
| axe-core 4.10 | 0 violations on 9 pages (home en/tr, shop, FOLD, collection, trade, journal article, philosophy, material) |
| Keyboard | Skip link, mega menu, dialogs (focus trap, Esc, focus return), gallery arrows |

**Lighthouse 12.6 (mobile emulation, local `next start`, no CDN):**

| Page | Perf | A11y | Best pr. | SEO* | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /en | 91 | 100 | 100 | 61 | 3.3 s | 0 | 170 ms |
| /en/shop | 93 | 100 | 100 | 50 | 3.3 s | 0 | 60 ms |
| /en/products/roots-fold | 92 | 100 | 100 | 50 | 3.2 s | 0 | 120 ms |
| /tr/collections/roots | 89 | 100 | 100 | 50 | 3.2 s | 0 | 200 ms |

\* SEO is low **by design**: pages are intentionally `noindex` and robots-blocked. Lighthouse also
reports the description as missing on dynamic routes because Next 15 streams metadata to non-bot
user agents; crawlers receive it in `<head>`.

**Known gaps**
- LCP 3.2–3.3 s is above the 2.5 s target. Expected to improve with CDN/edge hosting and real,
  optimised hero images; further options: preload only the critical font face, trim the hero
  placeholder SVG filter.
- Lighthouse's experimental `label-content-name-mismatch` flags placeholder captions inside labelled
  links/buttons (captions are `aria-hidden`). It disappears when real images replace placeholders.
- `bf-cache` is blocked by the auth/`no-store` responses in mode A — expected.

## Decisions & assumptions (defaults chosen per the brief)

- Docs live in `docs/`; README at the root links to them.
- Locales en (default), tr, de; fr/nl/es/it structurally ready.
- `SITE_MODE` is read at build time for static pages → changing mode means a redeploy.
- Static assets bypass auth (public brand images only; nothing private).
- Rate limiting is in-memory per instance — replace before mode B.
- Prices are never converted; each market has its own price list.
- Product JSON-LD only for purchasable products (none today) to avoid publishing unverified offers.
- No analytics or third-party scripts at all until a consent manager is approved.
- Shopify is preferred but **not assumed**; the adapter keeps the choice open.
- Sanity recommended as CMS (not connected).

## Dependencies

Runtime: next 15.5, react 19.1, react-dom 19.1, server-only, @fontsource/cormorant-garamond,
@fontsource-variable/manrope. Dev: typescript 5.9, tailwindcss 4.1 + @tailwindcss/postcss, eslint 9
+ eslint-config-next, @types/*. QA tools (axe-core, Lighthouse, Playwright) were run outside the
project and are not dependencies.
