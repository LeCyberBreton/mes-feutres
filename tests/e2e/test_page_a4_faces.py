# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""« Ma photo mystère », mode « Visages »: its place, its 99 colours, its file loaded at the first use, the faces told on the result."""
import shutil
import tempfile

import fixtures
import helpers
import portrait


class PageA4Faces(helpers.AppCase):
    """The sheet on the public page, with a drawn portrait."""

    @classmethod
    def setUpClass(cls):
        """Draws the pictures."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.face = portrait.portrait(cls.dir + '/face.png')
        cls.photo = fixtures.photo_page(cls.dir + '/photo.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the pictures."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    @staticmethod
    def loaded(page):
        """How many times the page has loaded visages.js."""
        return page.evaluate("performance.getEntriesByType('resource').filter(e => e.name.includes('visages.js')).length")

    def open_sheet(self, page):
        """Opens the sheet."""
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.wait_for_selector('.pa-set')

    def make(self, page, photo):
        """Makes the page of a photo and gives the line under it."""
        page.set_input_files('input[data-in="pafile"] >> nth=0', photo)
        page.click('.pa-fab[data-act="pastart"]')
        page.wait_for_selector('.pa-done .pa-pg', timeout=120000)
        return page.inner_text('.pa-meta small')

    def test_last_of_the_line_with_99_colours_and_the_others_keep_theirs(self):
        """« Fin » is gone, « Visages » ends the line; choosing it sets 99 colours, leaving it gives back the number before."""
        page = self.open_page(size=(360, 760))
        self.open_sheet(page)
        names = page.eval_on_selector_all('[data-act="papre"]', 'l => l.map(b => b.innerText.trim())')
        self.assertEqual(names, ['Normal', 'Précis', 'Ultra', 'Vitrail', 'Visages'])
        page.click('[data-act="pacol"][data-v="20"]')
        page.click('[data-act="papre"][data-v="face"]')
        page.wait_for_selector('[data-act="pacol"][data-v="99"].on')
        self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), 360)
        page.click('[data-act="papre"][data-v="precise"]')
        page.wait_for_selector('[data-act="pacol"][data-v="20"].on')

    def test_the_file_comes_at_the_first_calculation_and_the_face_is_found(self):
        """Nothing is loaded before the calculation; the result tells one face; a photo without a face says so; the file is asked for once."""
        page = self.open_page()
        self.open_sheet(page)
        page.click('[data-act="papre"][data-v="face"]')
        self.assertEqual(self.loaded(page), 0)
        self.assertIn('1 visage', self.make(page, self.face))
        page.click('[data-act="paagain"]')
        self.assertIn('Aucun visage repéré', self.make(page, self.photo))
        self.assertEqual(self.loaded(page), 1)

    def test_a_worker_started_for_another_mode_does_not_hide_the_faces(self):
        """A « Normal » page first, then « Visages » on the same sheet: the kept Worker, started without the code, is replaced."""
        page = self.open_page()
        self.open_sheet(page)
        self.assertNotIn('visage', self.make(page, self.face))
        page.click('[data-act="paagain"]')
        page.click('[data-act="papre"][data-v="face"]')
        page.click('.pa-fab[data-act="pastart"]')
        page.wait_for_function("(document.querySelector('.pa-meta small') || {innerText: ''}).innerText.includes('1 visage')", timeout=120000)

    def test_without_a_connection_the_first_time_a_message_says_so(self):
        """The file cannot be fetched: a message, and the settings stay."""
        page = self.open_page()
        self.open_sheet(page)
        page.click('[data-act="papre"][data-v="face"]')
        page.set_input_files('input[data-in="pafile"] >> nth=0', self.face)
        page.wait_for_selector('.pa-fab[data-act="pastart"]')
        page.context.set_offline(True)
        page.click('.pa-fab[data-act="pastart"]')
        page.wait_for_function("document.body.innerText.includes('demande une connexion')", timeout=10000)
        self.assertEqual(page.locator('.pa-set').count(), 1)
        page.context.set_offline(False)
        page.click('.pa-fab[data-act="pastart"]')
        page.wait_for_selector('.pa-done .pa-pg', timeout=120000)
        self.errors = [e for e in self.errors if 'ERR_FAILED' not in e[1]]      # the browser tells the cut itself
