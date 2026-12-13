# Site architecture

## Stack

Next.js 15 App Router · React 19 · TypeScript strict · Tailwind CSS 4 (tokens in `@theme`) ·
self-hosted fonts via `next/font/local` · no UI framework, no analytics, no state library.
Runtime dependencies: `next`, `react`, `react-dom`, `server-only`, two `@fontsource` font packages.

## Routes

All public routes live under `/[locale]` (`en`, `tr`, `de`). `/` redirects to the best locale
(cookie `cg-locale` → `Accept-Language` → `en`).

| Route | Template | Render |
| --- | --- | --- |
| `/` | Homepage, 10 chapters | Static |
| `/shop` | All objects, filters (family, material, function, availability), sort, view | Static shell + URL params |
| `/collections/[slug]` | Collection (ROOTS) | Dynamic |
| `/products/[slug]` | Product detail; `signatureTemplate: 'fold'` adds the 9-chapter FOLD story | Dynamic |
| `/rituals` | Shop the Ritual (5 rituals) | Static |
| `/philosophy` | Brand philosophy | Static |
| `/materials`, `/materials/[slug]` | Material library | Static / dynamic |
| `/journal`, `/journal/[slug]` | Journal index + article | Static / dynamic |
| `/care`, `/care/[slug]` | Care guides | Static / dynamic |
| `/trade` | Trade & hospitality application | Static |
| `/search` | Search results | Dynamic |
| `/bag` | Bag page | Static (client store) |
| `/checkout` | Explains hosted checkout; disabled before mode C | Static |
| `/account` | Account placeholder + wishlist | Static |
| `/contact` | Contact | Static |
| `/legal/[slug]` | Shipping & returns, privacy, terms, cookies (placeholders) | Dynamic |
| `/robots.txt`, `/sitemap.xml` | Disallow all / empty unless mode C | Static |

## Navigation

- **Desktop:** Shop (mega menu: all objects, rituals, materials, seven families, FOLD feature) ·
  Collections (mega menu: ROOTS) · Philosophy · Journal · Trade. Right: search, language, account,
  wishlist, bag.
- **Mobile:** full-screen `<dialog>` menu; search and bag stay in the bar.
- **Overlays:** search (instant results across products, collections, families, materials,
  journal, care; diacritic-insensitive), bag drawer, quick view, filter drawer, gallery fullscreen.
- **Footer:** primary lockup, newsletter, link columns, language, legal links, mode note.

## Operating modes

`SITE_MODE` (`src/config/site.ts`):

| Flag | A — private dev | B — brand preview | C — commercial |
| --- | --- | --- | --- |
| Basic auth | **on** (fail-closed) | off | off |
| Indexing (`robots`, `X-Robots-Tag`, meta) | noindex | noindex | allowed |
| Checkout | disabled | disabled | enabled only for purchasable products |
| Template fixtures (6 sample objects) | shown, test bag allowed | hidden (404) | hidden |
| Shot-list notes on placeholders | shown | hidden | hidden |
| Mode banner | shown | — | — |

Mode B and C require explicit approval (see [PRELAUNCH_CHECKLIST](PRELAUNCH_CHECKLIST.md)).
Mode is read at build time for static pages → changing it requires a rebuild.

## Security

- `src/middleware.ts`: Basic auth in mode A (constant-time comparison; 401 when credentials are
  missing in production), locale redirect, `X-Robots-Tag: noindex, nofollow, noarchive` outside C.
- Static assets (`/_next/static`, `/brand`, icons) bypass the middleware for performance; they
  contain no private data. Public brand images are therefore reachable without auth.
- Security headers (`next.config.ts`): `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`. HSTS (set at the host/CDN with the production
  domain) and a strict CSP with nonces are launch tasks.
- Server actions validate input, use a honeypot and an **in-memory** rate limit (per instance —
  replace with a shared store such as Upstash/Redis before mode B).
- `/admin` is a built-in editing panel (products, journal, images) behind its own login
  (ADMIN_USER / ADMIN_PASSWORD, HMAC-signed httpOnly SameSite=Strict session cookie, 8 h) on top of
  the mode A preview password. Middleware gates every `/admin` route and every server action
  re-checks the session. Edits are stored as a JSON overlay on the server disk
  (`src/lib/admin/store.ts`), applied when the commerce/CMS adapters read content, with a history
  snapshot before each save. Prices, stock and checkout are not editable there. See ADMIN_PANEL.md.
- Privileged tokens (`SHOPIFY_STOREFRONT_PRIVATE_TOKEN`, `SANITY_READ_TOKEN`) are only read in
  `server-only` modules.

## SEO

`lib/seo.ts → pageMetadata()` sets title, description, canonical, hreflang (+ `x-default`), Open
Graph and robots for every page. JSON-LD: Organization (layout), BreadcrumbList, Article.
`Product` JSON-LD is emitted only for purchasable products (none today). Sitemap is empty until
mode C. Next 15 streams metadata for dynamic routes; known crawlers receive it in `<head>`.

## Privacy

Only strictly necessary local storage is used (bag, wishlist, language cookie). No analytics,
pixels or third-party scripts are loaded. A consent manager must be in place **before** any
non-essential tracking is added.
