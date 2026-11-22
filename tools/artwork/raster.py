# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""From the SVG to the PNG files of the icons (rendered with Chromium, reduced with Pillow)."""
import io
import os

from PIL import Image

from buildlib import config
from .icon_svg import svg


def render(svg_text, px=1024):
    """Rasterises the SVG with Chromium and returns a Pillow image."""
    from playwright.sync_api import sync_playwright
    html = ('<html><head><style>body{margin:0;background:#000}</style></head><body>'
            + svg_text.replace('width="512" height="512"', f'width="{px}" height="{px}"') + '</body></html>')
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox'])
        pg = b.new_page(viewport={'width': px, 'height': px})
        pg.set_content(html)
        png = pg.screenshot(clip={'x': 0, 'y': 0, 'width': px, 'height': px})
        b.close()
    return Image.open(io.BytesIO(png)).convert('RGB')


def write_icons():
    """Writes assets/icon.svg, icon-512.png, icon-192.png, icon-180.png and icon-512-maskable.png."""
    os.makedirs(config.ASSETS, exist_ok=True)
    with open(config.ASSETS + 'icon.svg', 'w', encoding='utf-8') as f:
        f.write(svg(0.92))
    big, safe = render(svg(0.92)), render(svg(0.78))          # the maskable icon keeps its artwork inside the safe zone
    for name, src, size in (('icon-512.png', big, 512), ('icon-192.png', big, 192), ('icon-180.png', big, 180), ('icon-512-maskable.png', safe, 512)):
        src.resize((size, size), Image.LANCZOS).save(config.ASSETS + name, optimize=True)
    print('icons ok', [(f, os.path.getsize(config.ASSETS + f)) for f in sorted(os.listdir(config.ASSETS)) if f.startswith('icon')])
