# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Preview image: title with a pink glow, captions, and the app icon at the left of the title."""
from PIL import Image, ImageDraw, ImageFilter

from buildlib import config
from . import palette
from .preview_dots import H, SC, W, font, text_centered


def draw_title(im, title='Mes feutres'):
    """The title with a soft pink glow behind it; returns the new image."""
    ft = font('Poppins-Bold.ttf', 104)
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    box = gd.textbbox((0, 0), title, font=ft)
    tx, ty = (W - (box[2] - box[0])) / 2 - box[0], 86 * SC - (box[3] - box[1]) / 2 - box[1]
    gd.text((tx, ty), title, font=ft, fill=(255, 46, 147, 170))
    im = Image.alpha_composite(im.convert('RGBA'), glow.filter(ImageFilter.GaussianBlur(16 * SC))).convert('RGB')
    ImageDraw.Draw(im, 'RGBA').text((tx, ty), title, font=ft, fill=palette.INK)
    return im


def draw_captions(im):
    """The French and English taglines above and below the dots."""
    d = ImageDraw.Draw(im, 'RGBA')
    for y, text, size, colour in (
            (168, 'Le carnet gratuit de tes feutres de coloriage', 34, palette.INK),
            (210, 'The free notebook for your coloring markers', 27, palette.MUTE),
            (548, 'Réserve · Épuisés · À racheter · Nuancier en photo · Photo mystère', 26, palette.INK),
            (590, 'Sans compte, tes données restent sur ton appareil  ·  No account, your data stays on your device', 21, palette.MUTE)):
        text_centered(d, (W / 2, y * SC), text, font('Poppins-Medium.ttf', size), colour)
    return im


def draw_icon(im):
    """The app icon (rounded square, soft violet halo) at the left of the title."""
    size = 108 * SC
    ix, iy = 160 * SC, int((86 - 54) * SC)
    mark = Image.open(config.ASSETS + 'icon-512.png').convert('RGB').resize((size, size), Image.LANCZOS)
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=255)
    halo = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(halo).rounded_rectangle([ix, iy, ix + size, iy + size], radius=int(size * 0.22), fill=(183, 125, 255, 120))
    im = Image.alpha_composite(im.convert('RGBA'), halo.filter(ImageFilter.GaussianBlur(14 * SC))).convert('RGB')
    im.paste(mark, (ix, iy), mask)
    return im
