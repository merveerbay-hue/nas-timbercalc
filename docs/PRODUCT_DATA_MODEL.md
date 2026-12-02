# Product data model

Types: `src/lib/types.ts`. Rules: `src/lib/lifecycle.ts` (tested in `tests/lifecycle.test.ts`).
Localised fields use `Localized<T> = { en: T; tr?: T; de?: T; … }`; `t(value, locale)` falls back to
English and `isTranslated()` reports gaps.

## Entities

| Entity | Key fields |
| --- | --- |
| **Product** | `id`, `slug`, `reference` (e.g. `CG-RT-FOLD`), `title`, `subtitle`, `family`, `collection`, `lifecycle`, `publish`, `purchaseApproved`, `materials[]`, `functions`, `summary`, `story`, `media[]`, `variants[]`, `specifications[]`, `careGuide`, `accessories[]`, `related[]`, `signatureTemplate?`, `fixture?` |
| **ProductVariant** | `id`, `sku`, `title`, `swatch`, `materialSlug`, `prices: Partial<Record<Currency, number>>`, `marketAvailability: Record<market, { available; stock? }>` |
| **ProductSpecification** | `label`, `value`, `verified: boolean` — unverified values render with "provisional" |
| **ProductMedia** | `role` (primary, secondary, detail, lifestyle, mechanism, dimension) + `Media` |
| **Media** | `placeholder` (shotId, tone, aspect, brief) · `image` (src, alt, width, height) · `video` (src, poster, alt) |
| **Collection** | `slug`, `title`, `statement`, `intro[]`, `hero`, `publish` |
| **Family** | `key`, `name`, `description`, `accent`, `status: 'active' \| 'planned'` |
| **Material** | `slug`, `name`, `kicker`, `story`, `characteristics[]`, `care`, `tone`, `verified` |
| **Ritual** | `slug`, `title`, `story`, `media`, `hotspots[]`, `productIds[]` |
| **JournalArticle** | `slug`, `category`, `hero`, `minutes`, `title`, `dek`, `body: ArticleBlock[]`, `related[]` |
| **CareGuide** | `slug`, `title`, `steps[]`, `avoid[]`, `approved` |
| **Market** | `code`, `name`, `currency`, `locales[]`, `active`, `shipping` |
| **BrandSettings** | name, tagline, positioning, social (empty until verified) |
| **Cart / CartLine / Wishlist** | client store today; adapter-backed later |
| **Customer, OrderReference** | provider-owned; the app stores only references |
| **TradeApplication, NewsletterSubscriber** | validated by server actions; not stored in mock mode |
| **PolicyDocument** (shipping, returns, privacy, terms, cookies) | `legalReviewed: boolean` |

## Lifecycle

```
concept → prototype → validation → pre-order? → available → sold-out → discontinued
```

`ROOTS — FOLD` is `prototype`, `purchaseApproved: false`, no prices.

## Rules

```ts
isVisible(p, flags)      // published (or preview in A/B), and fixtures only when flags.showTemplateFixtures
isPurchasable(p, v, market, flags) =
     flags.checkoutEnabled            // mode C
  && !p.fixture
  && p.purchaseApproved
  && p.lifecycle === 'available'
  && market.active
  && v.prices[market.currency] != null
  && v.marketAvailability[market.code]?.available
canAddToTestBag(p, flags) // mode A + fixture only — exercises the bag UI with sample prices
```

Prices are stored per currency and **never converted** at runtime (`lib/format.ts`).

## The ROOTS range

| Ref | Name | Family | Material | Subtitle |
| --- | --- | --- | --- | --- |
| CG-RT-FOLD | ROOTS — FOLD | GRAIN | walnut | Preparation surface & elevated server (prototype) |
| CG-RT-LEVEL | ROOTS — LEVEL | GRAIN | oak | Preparation board |
| CG-RT-STIR | ROOTS — STIR | GRAIN | ash | Wooden utensil set (3) |
| CG-RT-NICHE | ROOTS — NICHE | NEST | walnut | Knife & tool keeper |
| CG-RT-STACK | ROOTS — STACK | NEST | oak | Stacking storage boxes (3) |
| CG-RT-MILL | ROOTS — MILL | FORAGE | ash, steel | Spice mill |
| CG-RT-CELLAR | ROOTS — CELLAR | FORAGE | stoneware, oak | Pantry jar |
| CG-RT-SOFRA | ROOTS — SOFRA | FEAST | walnut | Round serving tray |
| CG-RT-PASS | ROOTS — PASS | FEAST | oak | Long serving board |
| CG-RT-EMBER | ROOTS — EMBER | RITUAL | steel, walnut | Coffee pot (cezve) |
| CG-RT-PAUSE | ROOTS — PAUSE | RITUAL | stoneware | Cup & saucer (2) |
| CG-RT-REST | ROOTS — REST | PURE | steel, oak | Dish rack |
| CG-RT-SWEEP | ROOTS — SWEEP | PURE | ash | Dish brush, replaceable head |
| CG-RT-WORK | ROOTS — WORK | STUDIO | linen | Linen apron |
| CG-RT-CLOTH | ROOTS — CLOTH | STUDIO | linen | Kitchen cloths (2) |

All except FOLD are `concept`; names and copy are drafts. Every specification is `verified: false`
(dimensions, finish, origin, mechanisms, seals and hob compatibility are stated as "to be confirmed").

## Template fixtures

The fixture mechanism (`fixture: true`, mode A only, test bag) remains in code and tests, but the
six sample `fx-*` products were removed from the catalog once real names existed. To review bag
layouts again, add a fixture record temporarily — never ship one.
