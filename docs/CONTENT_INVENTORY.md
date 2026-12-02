# Content inventory

Status: **Draft** = written for preview, needs brand approval · **Placeholder** = must be replaced ·
**Pending** = depends on an external input · **Fixture** = test data, delete before launch.

## Brand & site

| Item | Location | Status |
| --- | --- | --- |
| Positioning, tagline, voice | `content/catalog.ts` (brand) | Draft |
| Homepage copy (10 chapters) | `content/home.ts` | Draft |
| UI dictionary en / tr / de | `i18n/dictionary.ts` | en, tr complete; de partial |
| Philosophy page | `app/[locale]/philosophy` | Draft, English only |
| Social links, contact address, company details | — | Pending (not invented) |

## Catalog

| Item | Status |
| --- | --- |
| ROOTS collection (title, statement, intro) | Draft |
| ROOTS — FOLD (summary, 9-chapter story, specs) | Draft; all specs `verified: false`; no price |
| Families ×7 (descriptions; all active) | Draft |
| ROOTS range: 14 named concept objects (`src/content/products-roots.ts`) — names, subtitles, functions, summaries and 3-paragraph stories in en / tr / de | Draft copy for brand approval; lifecycle `concept`, no prices, specs unverified |
| Reviews | None. The product page states that reviews appear after launch |

## Editorial

| Item | Count | Status |
| --- | --- | --- |
| Materials (walnut, oak, ash, stoneware, steel, linen) | 6 | Draft; origin claims not made |
| Rituals (morning table, quiet kitchen, coffee, Sunday gathering, everyday preparation) | 5 | Draft |
| Journal articles | 7 | Draft (reimagining the Anatolian table, beauty of wood grain, a more considered kitchen, objects that adapt, understanding walnut and oak, the art of gathering, caring for wooden kitchen objects) |
| Care guides (wooden boards, stoneware, stainless steel, linen, folding mechanisms) | 5 | Draft, `approved: false` — need product/testing sign-off |
| Policies (shipping & returns, privacy, terms, cookies) | 4 | Placeholder, `legalReviewed: false` |

## Media

Every image is a placeholder with a shot ID → [PHOTOGRAPHY_SHOT_LIST](PHOTOGRAPHY_SHOT_LIST.md).
Logo assets are final-derived; vector logo pending. Default OG image: `public/brand/og-default.png`.

## Owners (to assign)

Brand copy · product data & specs · translations (tr, de) · legal · photography · CMS entry.
