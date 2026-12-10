# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The simple screens of the screenshots (no calculation): what to click, then the picture. Selectors are attributes (data-act, data-r…), never a text, so the same code shoots both languages."""
from buildlib import config

from . import screens_data
from .screens_page import save


def scroll_to(page, selector, block='start'):
    """Scrolls the open sheet (or the page) so that an element is at its top or at its bottom."""
    page.eval_on_selector(selector, "(e, b) => e.scrollIntoView({block: b})", block)


def collection(page):
    """Shows the Collection side of the home screen (the app opens on Projects)."""
    page.click('.bbar [data-act="tab"][data-k="col"]')
    page.wait_for_selector('#app .pcard')


def home(page, path):
    """The home screen: counters, search, the first sets."""
    collection(page)
    save(page, path)


def open_set(page):
    """Opens the sheet of the first product (GuangNa) on its set of 360."""
    collection(page)
    page.click('#app .pcard >> nth=0')
    page.wait_for_selector('.sheet .dotb')


def set_sheet(page, path):
    """A set: the dots, with the stock, favourite and shopping marks on them."""
    open_set(page)
    save(page, path)


def marker(page, path):
    """One marker: stock, then the card « Où l'acheter » with three suppliers (the third does not sell it)."""
    open_set(page)
    page.click('.sheet .dotb[data-num="602"]')
    page.wait_for_selector('.sup-card .sup.off')
    scroll_to(page, '.sup-card', 'end')
    save(page, path)


def find(page, path):
    """« Trouver par couleur »: a light blue typed as a code, the closest markers of the collection."""
    page.fill('[data-in="hex"]', 'ABABF7')
    page.wait_for_selector('[data-r="fres"] .dotb')
    save(page, path)


def cart(page, path):
    """The shopping list, read as « Le moins cher »: two suppliers, shipping, the total."""
    page.wait_for_selector('.cfoot .ctot')
    save(page, path)


def photo(page, path):
    """Projets, the picture button: the photo of the guitar, and the two things the app can make of it."""
    with page.expect_file_chooser() as chooser:
        page.click('.fab-pj')
    chooser.value.set_files(config.ROOT + 'docs/img/examples/guitar-photo.jpg')
    page.wait_for_selector('.pjn-img img')
    page.wait_for_function("document.querySelector('.pjn-img img').complete")
    page.wait_for_timeout(400)
    save(page, path)


# name, theme, notebook, deeplink, function, also in English (the README shows the English ones only)
SIMPLE = [('home', 'neon', screens_data.collection, '', home, True), ('set', 'neon', screens_data.collection, '', set_sheet, False),
          ('marker', 'light', screens_data.collection, '', marker, True), ('find', 'neon', screens_data.collection, 'find', find, False),
          ('cart', 'light', screens_data.shopping, 'cart', cart, True), ('photo', 'light', screens_data.collection, 'pro', photo, True)]
