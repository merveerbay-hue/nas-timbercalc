"""Derive the CROW & GRAIN logo asset set from the approved raster artwork.

The approved source is never redrawn. Every output is made from the source
pixels only: the paper background is removed by turning ink density into an
alpha channel, then the ink is filled with a flat brand colour. Geometry,
proportions and the symbol/wordmark relationship stay exactly as approved.

Usage:  python3 tools/brand/extract_logo.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "brand/logo/source/crow-grain-approved-logo-source.png"
SHA256 = "241a3dc1921f0507162b8762e148ac1761f155821aaae54cd7b859e05550b8a0"
OUT = ROOT / "brand/logo"

ESPRESSO = (0x35, 0x25, 0x16)
LINEN = (0xF1, 0xE4, 0xD3)
PAPER = (0xF8, 0xF5, 0xEF)
BLACK = (0, 0, 0)

# Luminance of the lightest paper-texture speck (≈214) and of solid ink (≈38).
PAPER_CUTOFF = 211.0
INK_SOLID = 48.0

# Bounding boxes measured on the source (left, top, right, bottom), padded below.
BOX_MONOGRAM = (586, 156, 956, 625)
BOX_WORDMARK = (298, 627, 1241, 784)  # "crow & grain" incl. the i-dot
BOX_TAGLINE = (449, 799, 1102, 846)
BOX_FULL = (298, 156, 1241, 846)


def verify_source() -> None:
    import hashlib

    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    if digest != SHA256:
        raise SystemExit(f"Source artwork changed ({digest}); refusing to derive assets.")


def ink_alpha(img: Image.Image) -> np.ndarray:
    rgb = np.asarray(img.convert("RGB")).astype(float)
    lum = rgb @ np.array([0.299, 0.587, 0.114])
    alpha = np.clip((PAPER_CUTOFF - lum) / (PAPER_CUTOFF - INK_SOLID), 0.0, 1.0)
    return (alpha * 255).round().astype(np.uint8)


def crop_alpha(alpha: np.ndarray, box, pad: int) -> np.ndarray:
    left, top, right, bottom = box
    region = alpha[top:bottom, left:right]
    # Clear any ink belonging to neighbouring elements that sits in the box.
    return np.pad(region, pad, constant_values=0)


def colourise(alpha: np.ndarray, colour) -> Image.Image:
    h, w = alpha.shape
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[..., :3] = colour
    rgba[..., 3] = alpha
    return Image.fromarray(rgba, "RGBA")


def on_background(mark: Image.Image, bg, size=None, scale=1.0) -> Image.Image:
    if scale != 1.0:
        mark = mark.resize((round(mark.width * scale), round(mark.height * scale)), Image.LANCZOS)
    w, h = size or mark.size
    canvas = Image.new("RGBA", (w, h), bg + (255,))
    canvas.alpha_composite(mark, ((w - mark.width) // 2, (h - mark.height) // 2))
    return canvas.convert("RGB")


def fit(mark: Image.Image, max_w: int, max_h: int) -> Image.Image:
    ratio = min(max_w / mark.width, max_h / mark.height)
    return mark.resize((round(mark.width * ratio), round(mark.height * ratio)), Image.LANCZOS)


def square(mark: Image.Image, size: int, bg, fill_ratio: float) -> Image.Image:
    inner = fit(mark, round(size * fill_ratio), round(size * fill_ratio))
    canvas = Image.new("RGBA", (size, size), bg + (255,) if bg else (0, 0, 0, 0))
    canvas.alpha_composite(inner, ((size - inner.width) // 2, (size - inner.height) // 2))
    return canvas


def main() -> None:
    verify_source()
    alpha = ink_alpha(Image.open(SOURCE))

    # The wordmark's top band overlaps the monogram's bottom rows only in x-ranges
    # that do not intersect, so isolate each element with column masks.
    mono = alpha.copy()
    mono[:, :BOX_MONOGRAM[0]] = 0
    mono[:, BOX_MONOGRAM[2]:] = 0
    word = alpha.copy()
    word[:BOX_WORDMARK[1]] = 0

    parts = {
        "primary": crop_alpha(alpha, BOX_FULL, 48),
        "monogram": crop_alpha(mono, BOX_MONOGRAM, 24),
        "wordmark": crop_alpha(word, BOX_WORDMARK, 24),
        "wordmark-tagline": crop_alpha(alpha, (BOX_WORDMARK[0], BOX_WORDMARK[1], BOX_WORDMARK[2], BOX_TAGLINE[3]), 24),
    }

    png = OUT / "png"
    png.mkdir(parents=True, exist_ok=True)
    for name, a in parts.items():
        colourise(a, ESPRESSO).save(png / f"cg-{name}-espresso-transparent.png", optimize=True)
        colourise(a, LINEN).save(png / f"cg-{name}-linen-transparent.png", optimize=True)
        espresso = colourise(a, ESPRESSO)
        linen = colourise(a, LINEN)
        on_background(espresso, LINEN).save(png / f"cg-{name}-on-linen.png", optimize=True)
        on_background(linen, ESPRESSO).save(png / f"cg-{name}-on-espresso.png", optimize=True)

    mono_e = colourise(parts["monogram"], ESPRESSO)
    mono_l = colourise(parts["monogram"], LINEN)

    fav = OUT / "favicon"
    fav.mkdir(exist_ok=True)
    for size in (16, 32, 48, 180, 192, 512):
        square(mono_e, size, LINEN, 0.84).convert("RGB").save(fav / f"cg-favicon-{size}.png", optimize=True)
    square(mono_e, 256, None, 0.92).save(
        fav / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (256, 256)]
    )
    (fav / "cg-favicon-180.png").rename(fav / "apple-touch-icon.png")

    social = OUT / "social"
    social.mkdir(exist_ok=True)
    # Circle-safe: monogram sits inside the inscribed circle of the square.
    square(mono_l, 1080, ESPRESSO, 0.56).convert("RGB").save(social / "cg-avatar-espresso-1080.png", optimize=True)
    square(mono_e, 1080, LINEN, 0.56).convert("RGB").save(social / "cg-avatar-linen-1080.png", optimize=True)

    engrave = OUT / "engraving"
    engrave.mkdir(exist_ok=True)
    hard = np.where(parts["monogram"] >= 128, 255, 0).astype(np.uint8)
    colourise(hard, BLACK).save(engrave / "cg-monogram-engraving-black-1bit-preview.png", optimize=True)
    colourise(parts["monogram"], BLACK).save(engrave / "cg-monogram-engraving-black-transparent.png", optimize=True)

    print("Derived assets written to", OUT)


if __name__ == "__main__":
    main()
