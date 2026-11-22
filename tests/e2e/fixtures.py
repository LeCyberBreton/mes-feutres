# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Pictures drawn for the tests: a screenshot of a palette and its photograph (warm light, shadow, noise). Nothing here comes from a real person."""
import random

from PIL import Image, ImageDraw, ImageFilter

COLOURS = ['E8352B', 'F28C28', 'F4D03F', '8BC34A', '2E9E4F', '1ABC9C', '3F7FD9', '2C3E9E', '7E57C2', 'C2459F', '8D5B3A', '6E6E6E']
SIZE = (900, 600)


def _rgb(hex6):
    """(r, g, b) of "RRGGBB"."""
    return tuple(int(hex6[i:i + 2], 16) for i in (0, 2, 4))


def _on_paper(hex6, paper):
    """The colour an ink looks like on that paper: its reflectance times the paper's, in linear light."""
    lin = lambda v: (v / 255) ** 2.4
    return tuple(round(255 * (lin(a) * lin(b)) ** (1 / 2.4)) for a, b in zip(_rgb(hex6), paper))


def palette(background, colours=COLOURS):
    """A page of round swatches, four to a row, drawn smooth (twice as large, then reduced)."""
    big = Image.new('RGB', (SIZE[0] * 2, SIZE[1] * 2), background)
    draw = ImageDraw.Draw(big)
    for i, c in enumerate(colours):
        x, y = (150 + 200 * (i % 4)) * 2, (120 + 180 * (i // 4)) * 2
        draw.ellipse((x - 120, y - 120, x + 120, y + 120), fill=_rgb(c))
    return big.resize(SIZE, Image.LANCZOS)


def digital_page(path, colours=COLOURS):
    """A screenshot: white page, exact colours. Written to `path` (PNG)."""
    palette((255, 255, 255), colours).save(path)
    return path


def photo_page(path):
    """The same page photographed: cream paper, a warm lamp, a shadow on one side, a little noise. Written to `path` (PNG)."""
    im = palette((240, 234, 218))
    px, rnd = im.load(), random.Random(7)
    w, h = im.size
    for y in range(h):
        for x in range(w):
            k, r, g, b = 1 - 0.35 * x / w, *px[x, y]
            px[x, y] = tuple(max(0, min(255, int(v * k * f) + rnd.randint(-3, 3))) for v, f in ((r, 1.0), (g, 0.9), (b, 0.72)))
    im.filter(ImageFilter.GaussianBlur(0.6)).save(path)
    return path


def strokes_page(path, colours=COLOURS, skip=()):
    """Strokes of felt-tip on white paper, one under the other, photographed: a warm lamp, a shadow on one side, a little noise. A stroke
    whose index is in `skip` is left out (a marker that was forgotten). Written to `path` (PNG)."""
    paper = (244, 241, 233)
    im = Image.new('RGB', (600, 900), paper)
    draw, row = ImageDraw.Draw(im), 0
    for i, c in enumerate(colours):
        if i in skip:
            continue
        y = 70 + 68 * row
        draw.rounded_rectangle((170, y - 15, 430, y + 15), radius=15, fill=_on_paper(c, paper))
        row += 1
    px, rnd = im.load(), random.Random(11)
    for y in range(900):
        for x in range(600):
            k, r, g, b = 1 - 0.3 * x / 600, *px[x, y]
            px[x, y] = tuple(max(0, min(255, int(v * k * f) + rnd.randint(-2, 2))) for v, f in ((r, 1.0), (g, 0.92), (b, 0.78)))
    im.filter(ImageFilter.GaussianBlur(0.8)).save(path)
    return path
