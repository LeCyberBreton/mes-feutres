# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Preview image: the rows of colour dots, picked from the app's own catalogue (vivid colours only: dark ones vanish on black)."""
import colorsys
import json

from buildlib.sources import data

COLS = 11            # dots per row
SET_ID = 'gn-360'    # the set the colours are taken from


def rgb(h):
    """'RRGGBB' -> (r, g, b)."""
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def hsl(h):
    """'RRGGBB' -> (hue, saturation, lightness), each in 0..1."""
    r, g, b = [x / 255 for x in rgb(h)]
    hh, lig, sat = colorsys.rgb_to_hls(r, g, b)
    return hh, sat, lig


def pick_rows():
    """Three rows of COLS dots [(number, 'RRGGBB', hue, saturation, lightness), ...], each row spread across the hue circle."""
    cat = json.loads(data.catalog())
    colors = next(s for p in cat['products'] for s in p['sets'] if s['id'] == SET_ID)['colors']
    items = [(k, v) + hsl(v) for k, v in colors.items()]
    items = [it for it in items if it[3] > 0.45 and 0.40 < it[4] < 0.82]
    items.sort(key=lambda it: it[4])
    n = len(items)
    tiers = [items[int(n * 2 / 3):], items[int(n / 3):int(n * 2 / 3)], items[:int(n / 3)]]
    rows = []
    for t in tiers:
        t = sorted(t, key=lambda it: (it[2] + 0.03) % 1.0)
        rows.append([t[int(i * (len(t) - 1) / (COLS - 1))] for i in range(COLS)])
    return rows
