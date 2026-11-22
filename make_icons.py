# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
# Generates the app icons: original design, a 3x3 grid of glowing marker-cap dots on pure black
# (the app's "Néon" theme). Output: assets/icon-*.png
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import os

# neon marker colours (same family as the app's UI accents)
COLS = ['FF2E93', 'FF6B3D', 'FFE23B',
        'A6FF3B', '19FFB0', '19E3FF',
        '4D7CFF', 'B77DFF', 'FF4FD8']


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def make(size, pad):
    S = size * 4
    im = Image.new('RGB', (S, S), (0, 0, 0))
    # very faint vignette so the black does not look flat on a home screen
    glow = Image.new('L', (S, S), 0)
    ImageDraw.Draw(glow).ellipse([S * 0.1, S * 0.1, S * 0.9, S * 0.9], fill=26)
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.22))
    im = ImageChops.add(im, Image.merge('RGB', (glow, glow, glow)).point(lambda v: min(255, v)))

    extent = S * (1 - 2 * pad)
    cell = extent / 3
    r = cell * 0.40
    x0 = S * pad
    centers = [(x0 + cell * (i % 3 + 0.5), x0 + cell * (i // 3 + 0.5)) for i in range(9)]

    # soft halos (two radii), drawn on their own layer then blurred
    for blur, alpha, grow in ((r * 0.70, 210, 1.12), (r * 0.22, 230, 1.0)):
        layer = Image.new('RGBA', (S, S), (0, 0, 0, 0))
        dl = ImageDraw.Draw(layer)
        for (cx, cy), h in zip(centers, COLS):
            rr = r * grow
            dl.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=rgb(h) + (alpha,))
        layer = layer.filter(ImageFilter.GaussianBlur(blur))
        im = Image.alpha_composite(im.convert('RGBA'), layer).convert('RGB')

    d = ImageDraw.Draw(im, 'RGBA')
    for (cx, cy), h in zip(centers, COLS):
        c = rgb(h)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=c + (255,))
        # bright core + small specular, like a lit marker cap
        d.ellipse([cx - r * 0.80, cy - r * 0.80, cx + r * 0.80, cy + r * 0.80],
                  fill=tuple(min(255, int(v + (255 - v) * 0.10)) for v in c) + (255,))
        d.ellipse([cx - r * 0.52, cy - r * 0.62, cx - r * 0.12, cy - r * 0.30], fill=(255, 255, 255, 95))
    return im.resize((size, size), Image.LANCZOS)


os.makedirs('assets', exist_ok=True)
make(512, 0.15).save('assets/icon-512.png', optimize=True)
make(192, 0.15).save('assets/icon-192.png', optimize=True)
make(180, 0.15).save('assets/icon-180.png', optimize=True)
make(512, 0.26).save('assets/icon-512-maskable.png', optimize=True)
print('icons ok', [(f, os.path.getsize('assets/' + f)) for f in sorted(os.listdir('assets'))])
