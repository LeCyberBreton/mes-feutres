# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The screens that need the photo reader: a project made from a scanned palette, then the A4 page made from a photo and its solution."""
import os
import re
import tempfile

from PIL import Image, ImageDraw

from buildlib import config
from .screens_flows import scroll_to
from .screens_page import save, set_theme

PHOTO = config.ROOT + 'docs/img/examples/guitar-photo.jpg'        # the photo of the README examples
COLOURS = ['E8352B', 'F28C28', 'F4D03F', '8BC34A', '2E9E4F', '1ABC9C', '3F7FD9', '2C3E9E', '7E57C2', 'C2459F', '8D5B3A', '6E6E6E']
PRESET = 'precise'                                               # the level of detail of the A4 page: the one the README shows


def palette_picture(folder):
    """A screenshot of a printed palette (twelve round swatches on white), drawn here; returns its path."""
    im = Image.new('RGB', (1800, 1200), 'white')
    draw = ImageDraw.Draw(im)
    for i, hex6 in enumerate(COLOURS):
        x, y = 300 + 400 * (i % 4), 240 + 360 * (i // 4)
        draw.ellipse((x - 120, y - 120, x + 120, y + 120), fill='#' + hex6)
    path = os.path.join(folder, 'palette.png')
    im.save(path)
    return path


def coloring_picture(folder):
    """A coloring page drawn here, as a photo of the whole coloring: each colour of the palette fills one area, a large one and a small one in turn."""
    im = Image.new('RGB', (900, 1270), 'white')
    draw = ImageDraw.Draw(im)
    for i, hex6 in enumerate(COLOURS):
        x, y, r = 150 + 300 * (i % 3), 160 + 300 * (i // 3), (120 if i % 2 == 0 else 14)
        draw.ellipse((x - r, y - r, x + r, y + r), fill='#' + hex6)
    path = os.path.join(folder, 'coloring.png')
    im.save(path)
    return path


def project(page, path):
    """A project made from a scanned palette: acrylic for the large areas, gel for the small ones, sizes read on the photo of the whole coloring."""
    with tempfile.TemporaryDirectory() as tmp:
        picture = palette_picture(tmp)
        page.click('.bbar [data-act="tab"][data-k="pro"]')
        with page.expect_file_chooser() as chooser:
            page.click('.fab-pj')
        chooser.value.set_files(picture)
        page.click('[data-act="pjnfind"]')
        page.wait_for_selector('.pjr', timeout=60000)
        page.click('.pj-gam .sw[aria-label="Gel"]')
        page.click('[data-act="pjrp"][data-v="size"]')
        page.set_input_files('input[data-in="pjfull"]', coloring_picture(tmp))
        page.wait_for_function("document.querySelectorAll('.pjr .zc').length >= 10", timeout=60000)
    page.click('[data-act="pjph"]')                                  # the photo of the palette is hidden: « Voir la photo » shows it again
    scroll_to(page, 'input[data-in="pjth"]', 'center')
    save(page, path)


def make_page(page):
    """Projets, « Ma photo mystère »: gel next to acrylic, by size, the photo; waits for the page (it can take a minute)."""
    page.click('[data-act="tab"][data-k="pro"]')
    page.click('.pj-cl[data-act="pa"]')
    page.click('[data-act="papre"][data-v="%s"]' % PRESET)
    page.click('[data-act="pamore"]')                                # ranges and « Par taille » are folded under « Plus d'options »
    page.click('.pj-gam .sw[data-act="pagam"][data-v="gel"]')
    page.click('[data-act="pamode"][data-v="size"]')
    page.set_input_files('[data-in="pafile"]', PHOTO)
    page.wait_for_selector('[data-act="pastart"]:not([disabled])')
    page.click('[data-act="pastart"]')
    page.wait_for_selector('.pa-hatch', timeout=300000)


def a4_and_solution(page, paths):
    """The A4 page by size (light theme), then its solution behind the sum (neon theme): paths = (the page, the solution)."""
    make_page(page)
    scroll_to(page, '.pa-tone')
    save(page, paths[0])
    set_theme(page, 'neon')
    page.click('[data-act="pasol"]')
    page.click('[data-act="pasolyes"]')
    a, b = map(int, re.findall(r'\d+', page.inner_text('.pa-sum b')))
    page.fill('[data-in="pasolin"]', str(a + b))
    page.click('[data-act="pasolok"]')
    page.wait_for_selector('.pa-sol img[src^="blob:"]')
    page.eval_on_selector('.pa-sol img', 'e => e.decode()')
    save(page, paths[1])
