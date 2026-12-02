# Commerce architecture

## Principle

The storefront talks only to `CommerceAdapter` (`src/lib/commerce/types.ts`): list/get products
and collections, `createHostedCheckout()`. The backend can be chosen later without rewriting pages.

| Adapter | File | Status |
| --- | --- | --- |
| `mock` | `lib/commerce/mock.ts` | Active. Reads `src/content/catalog.ts`. `createHostedCheckout` always returns `disabled`. |
| `shopify` | `lib/commerce/shopify.ts` | Stub. Storefront API client shape, server-only token; refuses checkout until configured **and** mode C. |

Selected by `COMMERCE_PROVIDER` (default `mock`).

## Checkout

- Always **hosted or tokenized** (Shopify Checkout, Stripe Checkout, Adyen/iyzico hosted pages…).
  The app sends line IDs + market and receives a redirect URL. No card field ever exists in this codebase.
- `/checkout` currently explains that checkout is unavailable during preview.
- Live payments, payment accounts and paid subscriptions are **not** created — they need approval.

## Option evaluation

| Criterion | A. Shopify (Storefront API, headless) | B. Modular (commerce engine + PSP) |
| --- | --- | --- |
| Time to launch | Fast; checkout, tax, inventory, orders included | Slower; more integration |
| Multi-market / currencies | Shopify Markets (EUR, GBP, USD; TRY to verify) | Full control |
| Türkiye entity | **Unverified.** Shopify Payments availability for a Turkish legal entity must be confirmed with Shopify; a third-party gateway (e.g. iyzico, PayTR) may be required for TRY | Local PSP (iyzico, PayTR) + international PSP (Stripe/Adyen) per entity |
| Checkout control | Shopify-hosted checkout (limited branding) | Fully branded hosted pages from PSP |
| Running cost | Plan + transaction fees | Engine hosting + PSP fees + more engineering |
| Lock-in | Medium (adapter limits it) | Low |

**Recommendation (to verify, not decided):** start with **Shopify headless** if the company can
operate a supported Shopify entity/payment setup for the EU/UK/US markets; otherwise use a modular
setup (e.g. Medusa or commercetools + Stripe/Adyen for international, iyzico for Türkiye). Questions
to answer first:

1. Which legal entity sells into which market (TR, EU, UK, US)?
2. Is Shopify Payments available for that entity? If not, which gateway?
3. Who is merchant of record for duties/VAT (DDP vs DAP)?
4. Fulfilment: own warehouse or 3PL per region? (none exists yet — do not claim one)

## CMS

Pages read content through the repository in `src/lib/cms/index.ts` (mock content in
`src/content/`). **Recommended:** Sanity — structured, localised fields per document, image
pipeline with hotspots (ritual "shop the look"), draft preview via a server-only token, role-based
access for an admin team. Products: commerce data (price, stock, SKU) stays in the commerce backend;
editorial data (story, media, specs) lives in the CMS, joined by `reference`.

## Admin

No admin UI is built into the storefront. Administration is done in the commerce back-office and CMS
studio (each with SSO/2FA). If an internal tool is ever added, it must sit behind authentication and
never expose privileged tokens to the client.

## Connecting a real backend (later, with approval)

1. Implement the adapter methods against the chosen API; keep tokens server-only.
2. Map provider products to `Product` (`lifecycle`, `purchaseApproved` still decided by us).
3. Implement `createHostedCheckout()` → provider checkout URL.
4. Test in the provider's sandbox; keep `SITE_MODE` ≠ C.
5. Go through the [PRELAUNCH_CHECKLIST](PRELAUNCH_CHECKLIST.md).
