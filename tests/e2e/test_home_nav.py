# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the bottom bar is the only navigation (Accueil, Feutres, Courses, Menu); Accueil always offers three large choices, then the project to go on with, then the others."""
import shutil
import tempfile

from PIL import Image

import helpers

COLOURS = [['AABBCC', '', i, i] for i in range(18)]
PROJECTS = {'a': {'n': 'Le chat de Martin', 'st': 0, 'at': 5, 'p': COLOURS, 'dn': {'%d,%d' % (i, i): 1 for i in range(7)}},
            'b': {'n': 'Fleurs de Jean', 'st': 1, 'at': 9, 'p': COLOURS}, 'c': {'n': 'Bateau', 'st': 0, 'at': 3, 'p': COLOURS[:5]}}


class HomeNav(helpers.AppCase):
    """The bottom bar and the choices of Accueil."""

    def test_the_bar_switches_the_sections(self):
        """The app opens on Accueil, with no search, counter or round button; Feutres brings them."""
        page = self.open_page(section=None)
        self.assertEqual(page.locator('.seg-b').count(), 0)
        self.assertEqual(page.locator('.bbar .scan').count(), 0)
        self.assertEqual(page.get_attribute('.bbar [data-k="pro"]', 'aria-current'), 'page')
        self.assertEqual(page.inner_text('.pj-ask h2'), 'Que veux-tu faire ?')
        feutres = ('.homesearch', '.tiles', '.fab[data-act="newset"]')
        for selector in feutres:
            self.assertFalse(page.is_visible(selector), selector)
        page.click('.bbar [data-k="col"]')
        self.assertEqual(page.get_attribute('.bbar [data-k="col"]', 'aria-current'), 'page')
        for selector in feutres:
            self.assertTrue(page.is_visible(selector), selector)
        self.assertEqual(page.locator('.pj-ask').count(), 0)
        page.click('.bbar [data-k="pro"]')
        self.assertEqual(page.get_attribute('.bbar [data-k="pro"]', 'aria-current'), 'page')
        self.assertIsNone(page.get_attribute('.bbar [data-k="col"]', 'aria-current'))
        page.click('.pj-ask [data-k="col"]')
        page.wait_for_selector('.pcard')
        self.assertEqual(self.errors, [])

    def test_continuer_shows_the_newest_project_that_is_not_finished(self):
        """The three choices stay above it; the finished project is with the others; a touch opens the project."""
        page = self.open_page(nb=helpers.notebook(j=PROJECTS), section=None)
        self.assertEqual(page.locator('.pj-ask .pj-cl').count(), 3)
        self.assertEqual(page.inner_text('.pj-go b'), 'Le chat de Martin')
        self.assertEqual(page.inner_text('.pj-go small'), '7 sur 18 coloriées')
        self.assertEqual(page.locator('.pj-scroll .pj-card b').all_inner_texts(), ['Fleurs de Jean', 'Bateau'])
        self.assertEqual(page.locator('.pj-scroll .pj-ok').count(), 1)
        page.click('.pj-go')
        page.wait_for_selector('.sheet input[data-in="pjname"]')
        self.assertEqual(page.input_value('.sheet input[data-in="pjname"]'), 'Le chat de Martin')

    def test_the_progress_under_a_thumbnail_is_never_cut(self):
        """« 45 sur 99 » fits under the small cards, on an ordinary and a narrow phone, in both displays."""
        many = [['AABBCC', '', i, i] for i in range(99)]
        projects = dict(PROJECTS, c={'n': 'Bateau', 'st': 0, 'at': 3, 'p': many, 'dn': {'%d,%d' % (i, i): 1 for i in range(45)}})
        for size in ((390, 844), (320, 640)):
            page = self.open_page(nb=helpers.notebook(j=projects), section=None, size=size)
            for display in ('normal', 'big'):
                page.evaluate('d => { document.documentElement.dataset.size = d; }', display)
                self.assertEqual(page.locator('.pj-scroll small').all_inner_texts(), ['18 couleurs', '45 sur 99'])
                self.assertEqual(page.eval_on_selector_all('.pj-scroll small', 'l => l.filter(e => e.scrollWidth > e.clientWidth).length'), 0, (size, display))

    def test_the_shortcut_to_the_search_shows_feutres(self):
        """?go=search (a shortcut of the installed app) puts the cursor in the search field, which is not on Accueil."""
        page = self.open_page(section=None)
        page.goto(self.server.url + 'index.html?go=search')
        page.wait_for_selector('.homesearch input:focus')

    def test_a_photo_becomes_a_page_from_its_choice(self):
        """« Transformer ma photo en coloriage » opens the sheet « Ma photo mystère »; the photo given there can be straightened, and the page made."""
        folder = tempfile.mkdtemp(prefix='feutres-nav-')
        self.addCleanup(shutil.rmtree, folder, True)
        photo = folder + '/p.png'
        Image.new('RGB', (600, 800), (200, 120, 60)).save(photo)
        page = self.open_page(section=None)
        page.click('.pj-cl[data-act="pa"]')
        page.set_input_files('[data-in="pafile"]', photo)
        page.wait_for_selector('[data-act="pawarp"]')
        self.assertFalse(page.is_disabled('[data-act="pastart"]'))
