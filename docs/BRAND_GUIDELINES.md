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

Web palette (December 2026): two warm creams, one ink and one earth tone, adopted after the
charles.fr reference. The logo files keep their original colour and are not recoloured.

| Token | Hex | Role |
| --- | --- | --- |
| espresso / soil | `#1F1C13` | Ink: text, dark sections, footer, buttons |
| paper | `#FBF7F2` | Page and header background |
| chalk / linen | `#FFFCF8` | Panels, drop-down menus, light text on ink and images |
| muted | `#675E49` | Secondary text, inactive language, menu headings (6:1 on paper) |
| oak / olive / clay (+ -ink) | `#675E49` | The single earth tone: accent panels and accent text |
| stone | `#E6E0D6` | Hairlines, borders (derived tint) |

Previous palette, kept for print and packaging reference: espresso `#352516`, linen `#F1E4D3`,
paper `#F8F5EF`, chalk `#FDFBF7`, stone `#D8D0C3`, soil `#29251F`, muted `#746D62`,
oak `#987555`, olive `#747B61`, clay `#AD7055`.

## Typography

- **EB Garamond** (SIL Open Font License) — one family for everything: headlines, body, interface.
- Interface and labels: 16 px, sentence case, no tracking (menu on mobile 15 px).
- Numbers in specifications and prices use tabular lining figures.
- Self-hosted variable font (400–800, roman and italic) with Latin + Latin Extended subsets
  (Turkish ğ ş ı İ, German ß ä ö ü).

## Menu

- Desktop: two 60 px rows on paper — search with label (left), wordmark (centre), languages
  `En | Tr | De` with account, wishlist and bag (right); primary links centred in the second row with a
  1 px underline on hover/open. Drop-downs are full-width chalk panels: muted heading in a 200 px
  column, then link columns at a 42 px rhythm; the page behind dims to ink at 35 %.
- Mobile: one 60 px row — six-dot menu mark (3 × 2 grid of 2 px squares) at 30 px from the edge,
  wordmark centred, search and bag right. The menu opens full screen on chalk with a 10 px cross;
  sections with children show a chevron and slide in sideways (0.5 s, `cubic-bezier(0.4,0,0.2,1)`).
- Colour and underline transitions: 0.5 s, `cubic-bezier(0.4,0,0.2,1)`.

## Imagery (summary)

Natural window light, real materials, real hands, restrained props, warm neutral grading.
No CGI of unvalidated mechanisms, no AI-generated product imagery presented as real. Full direction
in [ART_DIRECTION.md](ART_DIRECTION.md).
