"""Firstlook film grade: one consistent look for every still.

Usage:
    python film_grade.py INPUT OUTPUT [--mode color|bw|super8] [--seed N]

color  : warm highlights, lifted blacks, muted greens, soft halation, fine grain, vignette
bw     : black-and-white version with the same lifted blacks and a little more grain
super8 : 4:3 crop, softer, heavier grain, warm light leak and a black film-gate border

Needs Pillow and numpy.
"""

import argparse

import numpy as np
from PIL import Image, ImageFilter


def to_float(im):
    return np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0


def to_image(a):
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def blur(a, radius):
    """Gaussian blur on a float image (via Pillow, channel by channel)."""
    # Pillow only blurs 8-bit images, so shift/scale into 0..255 and back.
    lo, hi = float(a.min()), float(a.max())
    span = max(hi - lo, 1e-6)
    chans = []
    for c in range(a.shape[2]):
        ch = Image.fromarray(((a[..., c] - lo) / span * 255 + 0.5).astype(np.uint8), mode="L")
        ch = ch.filter(ImageFilter.GaussianBlur(radius))
        chans.append(np.asarray(ch, dtype=np.float32) / 255.0 * span + lo)
    return np.stack(chans, axis=2)


def tone_curve(x, lift=0.055, shoulder=0.93):
    """Lift the blacks and roll off the highlights softly (film-like curve)."""
    x = lift + (1 - lift) * x
    # soft shoulder: compress values above ~0.7 toward `shoulder`
    knee = 0.7
    over = np.clip(x - knee, 0, None)
    x = np.where(x > knee, knee + (shoulder - knee) * (1 - np.exp(-over / (shoulder - knee))), x)
    # gentle S for a bit of mid contrast
    return x + 0.06 * np.sin((x - 0.5) * np.pi) * (1 - np.abs(2 * x - 1))


def rgb_to_hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(axis=2), a.min(axis=2)
    d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6.0
    s = np.where(mx > 0, (mx - mn) / (mx + 1e-6), 0)
    return h, s, mx


def hsv_to_rgb(h, s, v):
    i = np.floor(h * 6) % 6
    f = h * 6 - np.floor(h * 6)
    p, q, t = v * (1 - s), v * (1 - f * s), v * (1 - (1 - f) * s)
    conds = [i == k for k in range(6)]
    r = np.select(conds, [v, q, p, p, t, v])
    g = np.select(conds, [t, v, v, q, p, p])
    b = np.select(conds, [p, p, t, v, v, q])
    return np.stack([r, g, b], axis=2)


def colour(a):
    # warm white balance, a bit more in the highlights
    lum = a.mean(axis=2, keepdims=True)
    a = a * np.array([1.035, 1.0, 0.94]) + lum * np.array([0.015, 0.005, -0.02])
    h, s, v = rgb_to_hsv(np.clip(a, 0, 1))
    # muted greens (hue ~0.17-0.45): less saturation, nudge toward olive/yellow
    green = np.clip(1 - np.abs(h - 0.3) / 0.15, 0, 1)
    s = s * (1 - 0.35 * green)
    h = h - 0.025 * green
    # overall saturation a touch lower, protect skin (hue ~0.02-0.1)
    skin = np.clip(1 - np.abs(h - 0.06) / 0.06, 0, 1)
    s = s * (0.9 + 0.08 * skin)
    a = hsv_to_rgb(h % 1.0, np.clip(s, 0, 1), v)
    # olive-teal tint in the shadows, warm in the highlights
    lum = a.mean(axis=2, keepdims=True)
    a = a + (1 - lum) ** 2 * np.array([-0.01, 0.008, 0.012]) + lum ** 2 * np.array([0.02, 0.008, -0.015])
    return a


def halation(a, strength=0.12):
    lum = a.mean(axis=2, keepdims=True)
    bright = np.clip((lum - 0.78) / 0.22, 0, 1) * a
    glow = blur(bright, max(a.shape[1] / 220, 4)) * np.array([1.0, 0.45, 0.25])
    return a + strength * glow


def soften(a, amount=0.35):
    """Take the digital edge off: mix in a slightly blurred copy."""
    return a * (1 - amount) + blur(a, 1.1) * amount


def grain(a, rng, amount=0.035, size=1.3, mono=True):
    h, w = a.shape[:2]
    n = rng.normal(0, 1, (h, w, 1 if mono else 3)).astype(np.float32)
    n = blur(np.repeat(n, 3, axis=2) if mono else n, size * 0.6)
    n = n / (n.std() + 1e-6)
    lum = a.mean(axis=2, keepdims=True)
    weight = 0.25 + 0.75 * (4 * lum * (1 - lum))  # most grain in the mids, little in highlights
    return a + amount * n * weight


def vignette(a, strength=0.13):
    h, w = a.shape[:2]
    y, x = np.ogrid[-1:1:h * 1j, -1:1:w * 1j]
    r = np.sqrt(x ** 2 + y ** 2) / np.sqrt(2)
    return a * (1 - strength * r[..., None] ** 2.2)


def light_leak(a, rng):
    h, w = a.shape[:2]
    x = np.linspace(0, 1, w)[None, :, None]
    side = rng.choice([0, 1])
    d = x if side == 0 else 1 - x
    leak = np.exp(-d / 0.18) * np.array([1.0, 0.45, 0.15])
    return a + 0.35 * leak


def film_gate(img, border_frac=0.045):
    """Black film-gate border with rounded inner corners (Super 8 feel)."""
    w, h = img.size
    b = int(min(w, h) * border_frac)
    canvas = Image.new("RGB", (w + 2 * b, h + 2 * b), (8, 7, 6))
    mask = Image.new("L", (w, h), 0)
    from PIL import ImageDraw
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius=int(min(w, h) * 0.06), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(b * 0.15))
    canvas.paste(img, (b, b), mask)
    return canvas


def grade(im, mode="color", seed=7):
    rng = np.random.default_rng(seed)
    if mode == "super8":
        w, h = im.size
        cw = int(h * 4 / 3)
        if cw < w:
            im = im.crop(((w - cw) // 2, 0, (w - cw) // 2 + cw, h))
    a = to_float(im)
    if mode == "bw":
        a = (a * np.array([0.36, 0.5, 0.14])).sum(axis=2, keepdims=True).repeat(3, axis=2)
        a = tone_curve(a, lift=0.06, shoulder=0.95)
        a = a * np.array([1.0, 0.99, 0.965])  # faint warm paper tone
        a = soften(a, 0.3)
        a = grain(a, rng, amount=0.03, size=1.8)
        a = vignette(a, 0.16)
    else:
        a = colour(a)
        a = tone_curve(a)
        a = halation(a)
        a = soften(a, 0.55 if mode == "super8" else 0.35)
        if mode == "super8":
            a = blur(a, max(a.shape[1] / 650, 1.5))  # Super 8 is soft, not noisy
            a = light_leak(a, rng)
        a = grain(a, rng, amount=0.032 if mode == "super8" else 0.018, size=2.4 if mode == "super8" else 1.7)
        a = vignette(a, 0.25 if mode == "super8" else 0.13)
    out = to_image(a)
    if mode == "super8":
        out = film_gate(out)
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("input")
    ap.add_argument("output")
    ap.add_argument("--mode", default="color", choices=["color", "bw", "super8"])
    ap.add_argument("--seed", type=int, default=7)
    args = ap.parse_args()
    grade(Image.open(args.input), args.mode, args.seed).save(args.output, quality=88)
