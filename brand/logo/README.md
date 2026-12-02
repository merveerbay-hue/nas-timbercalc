# CROW & GRAIN — Logo asset system

The approved identity is an immutable brand asset. Nothing in this folder is
redrawn, retyped or regenerated. Every file is derived from
`source/crow-grain-approved-logo-source.png` (SHA-256 `241a3dc1…b8a0`) by
`tools/brand/extract_logo.py`: paper texture removed, ink converted to alpha,
then filled with a flat brand colour. Re-run the script to rebuild the set.

| Need | File |
| --- | --- |
| Primary complete logo (monogram + wordmark + tagline) | `png/cg-primary-*` |
| Standalone monogram | `png/cg-monogram-*` |
| Horizontal wordmark | `png/cg-wordmark-*` (and `cg-wordmark-tagline-*`) |
| Light background version | `*-espresso-transparent.png`, `*-on-linen.png` |
| Dark background version | `*-linen-transparent.png`, `*-on-espresso.png` |
| Transparent PNG | `*-transparent.png` |
| Favicon | `favicon/` (`favicon.ico`, 16/32/48/192/512, `apple-touch-icon.png`) |
| Social media avatar | `social/cg-avatar-*-1080.png` (circle-safe) |
| Product engraving | `engraving/` (black; 1-bit preview) |

Colours: ink Crow Espresso `#352516` on light, Natural Linen `#F1E4D3` on dark.

## Pending tasks (not done)

1. **Vectorization.** No production SVG exists yet. The source raster gives a
   monogram only ~370 px wide, so avatars and the 512 px favicon are upscaled
   and slightly soft. A designer must produce an approved master SVG/AI from the
   original artwork; the website will switch to it once approved. Do not use an
   auto-trace as the official logo without sign-off.
2. **Engraving file.** Laser/CNC engraving needs the approved vector. The PNGs in
   `engraving/` are previews for placement and scale only.
3. **Small-size favicon.** At 16–32 px the monogram detail (crow eye, hairlines)
   is lost. An approved simplified small-size cut may be needed; it must be
   drawn and approved by the brand owner, not invented here.
4. **Horizontal lockup.** A monogram-beside-wordmark lockup would change the
   approved symbol/wordmark relationship, so it is not produced. Requires approval.
