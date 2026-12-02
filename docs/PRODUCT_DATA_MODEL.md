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

## Template fixtures

Six sample products (`fx-*`) with sample EUR prices exist only to test the grid, filters, sort,
quick view and bag in mode A. They are labelled "Template fixture" in the UI, cannot be purchased,
never appear in B/C, and must be deleted (or replaced by real products) before launch.
