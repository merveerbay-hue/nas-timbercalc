# Localization guide

## Locales

| Locale | Status | Notes |
| --- | --- | --- |
| `en` | Source language, complete | Default and fallback |
| `tr` | UI complete; most content translated | Turkish casing (İ/ı) handled by `toLocaleUpperCase('tr')` where needed |
| `de` | UI partial, content partial | Falls back to English per field |
| `fr`, `nl`, `es`, `it` | Future-ready | Add to `LOCALES` in `src/i18n/config.ts` + dictionary block |

URL structure: `/{locale}/…`. Locale chosen by the switcher is stored in the `cg-locale` cookie.
`hreflang` alternates and `x-default` are emitted on every page.

## How strings work

- **UI strings:** `src/i18n/dictionary.ts`. `en` is the full type; other locales are deep partials
  merged over English, so a missing key never breaks a page.
- **Content:** `Localized<T>` fields in `src/content/*` (later: CMS localised fields). `t()` picks
  the locale or falls back to English; `isTranslated()` lets editors list gaps.
- Do not concatenate translated fragments; pass whole sentences.
- Brand names (CROW & GRAIN, ROOTS, FOLD, family names) and *clever by nature.* are **not translated**.

## Adding a locale

1. Add the code to `LOCALES` and the switcher label.
2. Add a dictionary block; translate content fields.
3. Check fonts cover the script (Latin Extended is included).
4. Review long words in headers/buttons at 390 px (German compounds).

## Markets & currency

`src/content/markets.ts`: TR (TRY), DE & NL (EUR), GB (GBP), US (USD), INT (EUR) — **all inactive**.
Preview pricing uses the DE market (EUR) for fixtures only. Prices are set per currency by the
business; there is **no automatic currency conversion**. Taxes, duties and shipping rules are per
market and come from the commerce backend after the operating model is decided.

## Translation workflow (recommended)

Source in English → professional translator (native, kitchen/design vocabulary) → in-context review
on the preview site → brand sign-off. Legal texts are translated only after legal review of the source.
