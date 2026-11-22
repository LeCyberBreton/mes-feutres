# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
# Generates the link-preview image (1200x630) shown when the page link is shared.
# Original artwork on pure black ("Néon" theme): the app's own colour dots, taken from the bundled catalogue.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import json, colorsys, os

FD = '/usr/share/fonts/truetype/google-fonts/'
SC = 2                                   # supersampling
W, H = 1200 * SC, 630 * SC
INK = (245, 245, 249)
MUTE = (157, 157, 173)
CYAN, ORANGE = (25, 227, 255), (255, 107, 61)
DARK = (7, 7, 10)

cat = json.load(open('catalog.json'))
gn = next(s for p in cat['products'] for s in p['sets'] if s['id'] == 'gn-360')
cols = {k: v for k, v in gn['colors'].items()}


def rgb(h): return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def hsl(h):
    r, g, b = [x / 255 for x in rgb(h)]
    hh, l, s = colorsys.rgb_to_hls(r, g, b)
    return hh, s, l


# vivid, bright-enough colours only (dark ones vanish on black): three rows, each spread across the hue circle
items = [(k, v) + hsl(v) for k, v in cols.items()]
items = [it for it in items if it[3] > 0.45 and 0.40 < it[4] < 0.82]
items.sort(key=lambda it: it[4])
n = len(items)
tiers = [items[int(n * 2 / 3):], items[int(n / 3):int(n * 2 / 3)], items[:int(n / 3)]]
COLS = 11
rows = []
for t in tiers:
    t = sorted(t, key=lambda it: (it[2] + 0.03) % 1.0)
    rows.append([t[int(i * (len(t) - 1) / (COLS - 1))] for i in range(COLS)])

im = Image.new('RGB', (W, H), (0, 0, 0))
d = ImageDraw.Draw(im, 'RGBA')


def font(name, size): return ImageFont.truetype(FD + name, int(size * SC))


def centered(text, cy, f, fill):
    box = d.textbbox((0, 0), text, font=f)
    d.text(((W - (box[2] - box[0])) / 2 - box[0], cy * SC - (box[3] - box[1]) / 2 - box[1]), text, font=f, fill=fill)


D, PX, PY = 70, 96, 88                    # dot diameter, pitch x / y (1x)
x0 = (1200 - ((COLS - 1) * PX + D)) / 2
y0 = 254

# halos first (blurred), then crisp dots on top
halo = Image.new('RGBA', (W, H), (0, 0, 0, 0))
hd = ImageDraw.Draw(halo)
for r, row in enumerate(rows):
    for c, it in enumerate(row):
        cx = (x0 + c * PX + D / 2) * SC; cy = (y0 + r * PY + D / 2) * SC; rad = D / 2 * SC * 1.12
        hd.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=rgb(it[1]) + (165,))
halo = halo.filter(ImageFilter.GaussianBlur(14 * SC))
im = Image.alpha_composite(im.convert('RGBA'), halo).convert('RGB')
d = ImageDraw.Draw(im, 'RGBA')

fnum = font('Poppins-Bold.ttf', 24)
fbad = font('Poppins-Bold.ttf', 18)
badges = {(0, 3): '2', (1, 7): '1', (2, 4): '3', (1, 1): '2'}      # "in stock" counters, like the app's dots
for r, row in enumerate(rows):
    for c, it in enumerate(row):
        cx = (x0 + c * PX + D / 2) * SC; cy = (y0 + r * PY + D / 2) * SC; rad = D / 2 * SC
        col = rgb(it[1])
        d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=col + (255,))
        lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2]
        tc = DARK if lum > 128 else (255, 255, 255)
        box = d.textbbox((0, 0), it[0], font=fnum)
        d.text((cx - (box[2] - box[0]) / 2 - box[0], cy - (box[3] - box[1]) / 2 - box[1] - 1 * SC), it[0], font=fnum, fill=tc + (255,))
        if (r, c) in badges:
            bx, by, br = cx + rad * 0.74, cy - rad * 0.74, 15 * SC
            d.ellipse([bx - br - 3 * SC, by - br - 3 * SC, bx + br + 3 * SC, by + br + 3 * SC], fill=(0, 0, 0, 255))
            d.ellipse([bx - br, by - br, bx + br, by + br], fill=CYAN + (255,))
            t = badges[(r, c)]; box = d.textbbox((0, 0), t, font=fbad)
            d.text((bx - (box[2] - box[0]) / 2 - box[0], by - (box[3] - box[1]) / 2 - box[1] - 1 * SC), t, font=fbad, fill=(3, 21, 26, 255))

# title with a soft pink glow behind it
title = 'Mes feutres'
ft = font('Poppins-Bold.ttf', 104)
tg = Image.new('RGBA', (W, H), (0, 0, 0, 0))
tgd = ImageDraw.Draw(tg)
box = tgd.textbbox((0, 0), title, font=ft)
tx = (W - (box[2] - box[0])) / 2 - box[0]; ty = 86 * SC - (box[3] - box[1]) / 2 - box[1]
tgd.text((tx, ty), title, font=ft, fill=(255, 46, 147, 170))
tg = tg.filter(ImageFilter.GaussianBlur(16 * SC))
im = Image.alpha_composite(im.convert('RGBA'), tg).convert('RGB')
d = ImageDraw.Draw(im, 'RGBA')
d.text((tx, ty), title, font=ft, fill=INK)

centered('Le carnet gratuit de tes feutres de coloriage', 168, font('Poppins-Medium.ttf', 34), INK)
centered('The free notebook for your coloring markers', 210, font('Poppins-Medium.ttf', 27), MUTE)
centered('Numéros · Réserve · Épuisés · Courses · Photo d’un nuancier', 548, font('Poppins-Medium.ttf', 26), INK)
centered('Sans compte, tes données restent sur ton appareil  ·  No account, your data stays on your device', 590, font('Poppins-Medium.ttf', 21), MUTE)

out = im.resize((1200, 630), Image.LANCZOS)
os.makedirs('assets', exist_ok=True)
out = out.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
out.save('assets/preview.png', optimize=True)
print('preview', os.path.getsize('assets/preview.png'), 'bytes', out.size)
