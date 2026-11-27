# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The screen of the straightening in « A4 portrait »: the photo of the README examples, the zone with the proportions of an A4 sheet."""
from .screens_a4 import PHOTO
from .screens_page import save


def warp(page, path):
    """Projets, « Page A4 à colorier », the photo, « Redresser la photo », then « A4 portrait » and the zone moved down a little."""
    page.click('[data-act="tab"][data-k="pro"]')
    page.click('.pj-cl[data-act="pa"]')
    page.set_input_files('[data-in="pafile"]', PHOTO)
    page.click('[data-act="pawarp"]')
    page.wait_for_selector('.pa-wbox img')
    page.click('[data-act="pawmode"][data-v="a4p"]')
    page.wait_for_selector('.pa-wbox.pa-lock')
    box = page.locator('.pa-wbox polygon').bounding_box()
    x, y = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
    page.mouse.move(x, y); page.mouse.down()
    page.mouse.move(x, y + 40, steps=5); page.mouse.up()
    save(page, path, 96)                           # the photo fills the screen: 96 colours keep the PNG under the limit
