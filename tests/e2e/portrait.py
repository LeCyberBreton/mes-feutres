# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""A drawn portrait (nobody real) for the tests of the « Visages » mode; the same head as tests/unit/mystery/portrait.js."""
from PIL import Image, ImageDraw

SKIN, DARK = (224, 172, 140), (52, 34, 26)
HEAD = [(0, 2.6, 2.1, 1.5, (40, 80, 150)), (0, -0.35, 1.2, 1.25, DARK), (0, 1.2, 0.45, 0.6, (180, 138, 112)), (0, 0, 1, 1.32, SKIN),
        (0, -1.15, 0.9, 0.45, DARK), (-0.42, 0.35, 0.3, 0.2, (240, 184, 150)), (0.42, 0.35, 0.3, 0.2, (240, 184, 150)), (-0.4, -0.36, 0.26, 0.05, DARK),
        (0.4, -0.36, 0.26, 0.05, DARK), (-0.4, -0.12, 0.2, 0.1, (245, 242, 238)), (0.4, -0.12, 0.2, 0.1, (245, 242, 238)), (-0.4, -0.12, 0.09, 0.1, (70, 110, 90)),
        (0.4, -0.12, 0.09, 0.1, (70, 110, 90)), (0, 0.3, 0.13, 0.07, (161, 124, 101)), (0, 0.18, 0.07, 0.3, (208, 160, 130)), (0, 0.7, 0.36, 0.11, (178, 72, 74))]


def portrait(path, size=(840, 1120)):
    """The portrait before a light blue wall, written to `path` (PNG)."""
    im = Image.new('RGB', size, (190, 205, 214))
    draw, cx, cy, r = ImageDraw.Draw(im), size[0] / 2, size[1] * 0.42, size[0] * 0.2
    for x, y, rx, ry, colour in HEAD:
        draw.ellipse((cx + (x - rx) * r, cy + (y - ry) * r, cx + (x + rx) * r, cy + (y + ry) * r), fill=colour)
    im.save(path)
    return path
