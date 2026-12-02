# CROW & GRAIN — digital experience

Premium international kitchen & living brand. *clever by nature.*
First collection **ROOTS**, signature object **ROOTS — FOLD** (`CG-RT-FOLD`).

> **Status: pre-launch, private (operating mode A).** Nothing is deployed publicly, no production
> domain is connected, no payment provider is connected and nothing can be purchased.
> Every page sends `noindex`. Launch requires explicit written approval — see
> [`docs/PRELAUNCH_CHECKLIST.md`](docs/PRELAUNCH_CHECKLIST.md).

## Quick start

```bash
npm install
cp .env.example .env.local        # SITE_MODE=A by default
npm run dev                       # http://localhost:3000 → redirects to /en
```

In local `next dev`, mode A works without credentials. For a production build, mode A **requires**
`PREVIEW_USER` and `PREVIEW_PASSWORD`; without them every request is refused (fail-closed).

```bash
SITE_MODE=A PREVIEW_USER=review PREVIEW_PASSWORD=change-me npm run build
SITE_MODE=A PREVIEW_USER=review PREVIEW_PASSWORD=change-me npm start
```

`SITE_MODE` is read at build time for statically generated pages: **changing the mode means a
rebuild/redeploy** (no code change).

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint (flat config, `next/core-web-vitals` + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` (strict, `noUncheckedIndexedAccess`) |
| `npm test` | Node test runner — lifecycle and purchase-rule tests |
| `npm run brand:assets` | Re-derives logo assets from the approved source (Python 3 + Pillow) |

## Repository map

```
brand/            approved logo source, derived assets, design tokens
docs/             all project documentation (index below)
public/brand/     web-ready logo PNGs + default social image
src/app/          Next.js App Router — /[locale]/… pages, server actions, robots, sitemap
src/components/   layout (header, drawers, footer), ui, shop, home
src/config/       operating modes and site URL
src/content/      mock CMS content: catalog, editorial, markets, homepage
src/i18n/         locales, dictionary (en / tr / de)
src/lib/          data model, commerce adapter, CMS repository, lifecycle rules, SEO, search
tests/            unit tests
tools/brand/      reproducible asset scripts
```

## Documentation

| Document | Purpose |
| --- | --- |
| [BRAND_GUIDELINES](docs/BRAND_GUIDELINES.md) | Positioning, voice, logo rules, colour and type usage |
| [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md) | Tokens, grid, components, motion, accessibility rules |
| [ART_DIRECTION](docs/ART_DIRECTION.md) | Creative blueprint, photography, video and motion direction |
| [SITE_ARCHITECTURE](docs/SITE_ARCHITECTURE.md) | Routes, navigation, page templates, operating modes, security |
| [PRODUCT_DATA_MODEL](docs/PRODUCT_DATA_MODEL.md) | Entities, lifecycle, visibility and purchase rules |
| [COMMERCE_ARCHITECTURE](docs/COMMERCE_ARCHITECTURE.md) | Adapter, Shopify vs modular evaluation, checkout, CMS recommendation |
| [CONTENT_INVENTORY](docs/CONTENT_INVENTORY.md) | Every piece of content, its status and owner |
| [PHOTOGRAPHY_SHOT_LIST](docs/PHOTOGRAPHY_SHOT_LIST.md) | Shot IDs used as placeholders across the site |
| [LOCALIZATION_GUIDE](docs/LOCALIZATION_GUIDE.md) | Locales, markets, currencies, translation workflow |
| [PRELAUNCH_CHECKLIST](docs/PRELAUNCH_CHECKLIST.md) | Gates that must be cleared before modes B and C |
| [IMPLEMENTATION_STATUS](docs/IMPLEMENTATION_STATUS.md) | What is built, mocked, pending; QA results; decisions |

## Hard rules (from the brief)

- No public deployment, production domain, live purchase or payment without explicit approval.
- Checkout is hosted/tokenized only. Raw card data never touches this application.
- Privileged tokens are server-only (never `NEXT_PUBLIC_*`).
- No invented inventory, reviews, press, awards, certifications, founders or dates.
- FOLD dimensions and mechanism are provisional; the mechanism is never drawn or animated until validated.
- The logo is never redrawn or retyped — only derived from the approved source.
