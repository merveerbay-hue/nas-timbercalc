# Brand guidelines — CROW & GRAIN

## Foundation

| | |
| --- | --- |
| Wordmark | `crow & grain` (lowercase in the logo; `CROW & GRAIN` in running text and metadata) |
| Tagline | *clever by nature.* — always lowercase, always with the full stop |
| Category | Premium kitchen & living objects in natural materials |
| First collection | ROOTS — *Rooted in nature. Refined for everyday life.* |
| Signature object | ROOTS — FOLD (`CG-RT-FOLD`) |
| Families | GRAIN · NEST · FORAGE · FEAST · RITUAL · PURE · STUDIO |

**Positioning.** Objects that are quietly intelligent: one form that does more than one thing, made
from honest materials, designed to stay on the table rather than in the cupboard.

**Cultural root.** The Anatolian folding floor table (*sofra*) — a shared, movable surface. It is
a reference, not a costume: no folklore motifs, no souvenir clichés.

## Voice

- Calm, precise, warm. Short sentences. Concrete nouns (walnut, edge, grain, bread) over adjectives.
- *Clever* means considered, not gadget-like. Never "revolutionary", "game-changing", "hack".
- Claims are only made when they can be verified. Unverified facts are labelled
  **provisional / target / to be confirmed** — on the page, not in a footnote.
- No invented customers, reviews, ratings, press quotes, awards, founders, years or certifications.
- Sustainability language is limited to verifiable material facts (species, origin once confirmed).

| Write | Avoid |
| --- | --- |
| "Moves from preparation to serving." | "The ultimate 2-in-1 kitchen hack!" |
| "≈ 155 mm elevated height (target)." | "Perfect height for every table." |
| "Photography pending." | Stock images of other brands' products |

## Logo

The approved artwork is `brand/logo/source/crow-grain-approved-logo-source.png`
(sha256 checked by `tools/brand/extract_logo.py`). Every web asset is **derived** from it — the
logo is never redrawn, retyped, re-kerned, outlined in another font or recoloured outside the
approved tones.

| Asset | Use |
| --- | --- |
| Primary lockup (monogram + wordmark + tagline) | Footer, social, brand pages |
| Wordmark | Header (176 px desktop, 132 px mobile) |
| Monogram | Favicon, app icon, engraving, small spaces |
| Engraving set | Product underside markings (real engraving only) |

Tones: **espresso** on light backgrounds, **linen** on dark backgrounds. Minimum clear space = the
height of the monogram's *&*. Minimum wordmark width 96 px on screen.

**Pending:** professional vectorization (SVG/PDF) from the source artwork. Until then the derived
PNGs are used at ≤ 2× their extracted resolution. See `brand/logo/README.md`.

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| espresso | `#352516` | Primary text, dark sections |
| linen | `#F1E4D3` | Warm neutral sections, text on dark |
| paper | `#F8F5EF` | Default page background |
| chalk | `#FDFBF7` | Raised surfaces, inputs |
| stone | `#D8D0C3` | Hairlines, borders |
| soil | `#29251F` | Footer, deepest sections |
| muted | `#746D62` | Secondary text (4.7:1 on paper; use `#635C52` on linen) |
| oak / olive / clay | `#987555` / `#747B61` / `#AD7055` | Family accents — fills, rules, large text only |
| oak-ink / olive-ink / clay-ink | `#7A5B3F` / `#5C634B` / `#8C533B` | Accent text that must pass 4.5:1 |

Family accents: GRAIN, FEAST → oak · NEST, FORAGE, PURE → olive · RITUAL, STUDIO → clay.

## Typography

- **Cormorant Garamond** (serif) — display, headlines, product names, pull quotes. Light/regular weights, generous size.
- **Manrope** (sans) — UI, body, labels. Labels are uppercase, 12 px, tracking 0.16 em.
- Numbers in specifications and prices use tabular lining figures.
- Both fonts are self-hosted (OFL) with Latin + Latin Extended subsets (Turkish ğ ş ı İ, German ß ä ö ü).

## Imagery (summary)

Natural window light, real materials, real hands, restrained props, warm neutral grading.
No CGI of unvalidated mechanisms, no AI-generated product imagery presented as real. Full direction
in [ART_DIRECTION.md](ART_DIRECTION.md).
