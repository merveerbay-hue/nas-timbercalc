# Art direction — creative blueprint

## Idea: *the table as a landscape*

The site is read like a slow walk around a table. Large, quiet material surfaces; type set like a
museum label; content that unfolds in chapters. The FOLD — one surface that moves from flat to
elevated — is the structural metaphor: pages move from **detail (preparation)** to **gathering
(serving)**.

**Mood words:** grounded, tactile, unhurried, precise, warm.
**Not:** rustic farmhouse, Scandinavian-generic white, luxury gold, folklore, tech-gadget.

## Homepage in 10 chapters

| # | Chapter | Content |
| --- | --- | --- |
| 01 | Hero | Full-bleed material film/still, wordmark, *clever by nature.* |
| 02 | Statement | One-sentence positioning, offset image |
| 03 | ROOTS | Collection introduction, oversized image + two details |
| 04 | Signature: FOLD | Hero still + "one object, two configurations" |
| 05 | Duality | Preparation / Serving / Gathering triptych |
| 06 | Families | The seven families with accent rules |
| 07 | Material library | Tabbed walnut · oak · ash · stoneware · steel · linen |
| 08 | Rituals | Horizontal strip of five rituals |
| 09 | Philosophy | Sticky image + principles |
| 10 | Journal + newsletter | Three articles and a waiting-list form |

## Layout language

- Asymmetric 12-column compositions; image and text rarely share the same column start.
- Big serif type against generous paper space; small uppercase labels as wayfinding.
- Numbered kickers (`01 —`) give each page a chapter rhythm.
- Dark sections (espresso/soil) are reserved for the FOLD story and footer — the "evening table".

## Photography

**Light:** natural window light, from one side, soft fall-off. No flash look, no seamless white
except for packshots.
**Surfaces:** pale stone, linen, limewash, unvarnished timber. Props are few and real (bread, olive
oil, coffee, ceramics) — never branded.
**People:** hands and partial figures in real use; diverse, unstyled, no posed smiles to camera.
**Grade:** warm neutrals, lifted blacks kept brown (espresso), never teal-orange.
**Packshots:** 4:5 primary, 1:1 details, consistent 3/4 angle and shadow direction across the range.
**Truthfulness:** only real prototypes/production pieces. The FOLD mechanism is photographed only on
the validated prototype. No AI-generated or CGI imagery presented as the real product.

Shot list with IDs: [PHOTOGRAPHY_SHOT_LIST.md](PHOTOGRAPHY_SHOT_LIST.md).

## Video

- Home hero: 8–12 s silent loop, material and light, no logo animation. MP4 (H.264) + WebM,
  ≤ 3 MB, poster frame, `prefers-reduced-motion` → poster only.
- FOLD hero: real hands moving the validated prototype from flat to elevated, single take.
- No music in-page; captions if speech is ever used.

## Placeholder strategy (current)

Until photography exists, each slot renders a procedural material texture (walnut, oak, stone,
linen, espresso…) with a paper-grain overlay. In mode A the shot ID and brief are printed on the
placeholder so reviewers see what is missing; in modes B/C only "Photography pending" shows.
Swapping in a real image is a content change (`Media` with `kind: 'image'`), not a code change.

## Motion

See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md#motion-principles). The FOLD viewer cross-fades two
schematic envelopes; it will be replaced by two synchronised photographs or a short video once the
prototype is validated — never by an animated mechanism drawn ahead of engineering.
