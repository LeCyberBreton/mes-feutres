# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Preview image: the glowing colour dots with their numbers and a few "in stock" count badges."""
from PIL import Image, ImageDraw, ImageFilter, ImageFont

from . import palette
from .preview_colours import COLS, rgb

SC = 2                                  # supersampling
W, H = 1200 * SC, 630 * SC
D, PX, PY = 70, 96, 88                  # dot diameter, pitch x / y (1x)
X0 = (1200 - ((COLS - 1) * PX + D)) / 2
Y0 = 254
BADGES = {(0, 3): '2', (1, 7): '1', (2, 4): '3', (1, 1): '2'}      # "in stock" counters, like the app's dots


def font(name, size):
    """A Poppins font at `size` px (1x)."""
    return ImageFont.truetype(palette.font_path(name), int(size * SC))


def centre(i, j, scale=1.0):
    """Centre (x, y) and radius, in supersampled px, of the dot at row i, column j."""
    return (X0 + j * PX + D / 2) * SC, (Y0 + i * PY + D / 2) * SC, D / 2 * SC * scale


def text_centered(d, xy, text, f, fill):
    """Draws `text` centred on xy (its bounding box, not its baseline)."""
    box = d.textbbox((0, 0), text, font=f)
    d.text((xy[0] - (box[2] - box[0]) / 2 - box[0], xy[1] - (box[3] - box[1]) / 2 - box[1]), text, font=f, fill=fill)


def draw_halos(im, rows):
    """Blurred glow behind every dot; returns the new image."""
    halo = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    for i, row in enumerate(rows):
        for j, it in enumerate(row):
            cx, cy, rad = centre(i, j, 1.12)
            hd.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=rgb(it[1]) + (165,))
    return Image.alpha_composite(im.convert('RGBA'), halo.filter(ImageFilter.GaussianBlur(14 * SC))).convert('RGB')


def draw_dots(im, rows):
    """Crisp dots with their numbers and count badges, on top of the halos."""
    d = ImageDraw.Draw(im, 'RGBA')
    fnum, fbad = font('Poppins-Bold.ttf', 24), font('Poppins-Bold.ttf', 18)
    for i, row in enumerate(rows):
        for j, it in enumerate(row):
            cx, cy, rad = centre(i, j)
            col = rgb(it[1])
            d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=col + (255,))
            tc = palette.DARK if 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2] > 128 else (255, 255, 255)
            text_centered(d, (cx, cy - SC), it[0], fnum, tc + (255,))
            if (i, j) in BADGES:
                bx, by, br = cx + rad * 0.74, cy - rad * 0.74, 15 * SC
                d.ellipse([bx - br - 3 * SC, by - br - 3 * SC, bx + br + 3 * SC, by + br + 3 * SC], fill=(0, 0, 0, 255))
                d.ellipse([bx - br, by - br, bx + br, by + br], fill=palette.BADGE + (255,))
                text_centered(d, (bx, by - SC), BADGES[(i, j)], fbad, (3, 21, 26, 255))
    return im
