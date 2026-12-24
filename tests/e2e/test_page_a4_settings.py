# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the settings of the A4 page put the photo first and fold the rarer options; the floating button chooses the photo then computes; the last settings come back; the previous result can be brought back and compared."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4


class PageA4Settings(helpers.AppCase):
    """Settings, remembered settings, previous result."""

    @classmethod
    def setUpClass(cls):
        """Draws the photo."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.photo = fixtures.photo_page(cls.dir + '/photo.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the photo."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    make = test_page_a4.PageA4.make
    save = test_page_a4.PageA4.save

    def open_sheet(self, page):
        """Opens « Ma photo mystère » from the Projets tab."""
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.wait_for_selector('.pa-set')

    def test_the_photo_comes_first_and_the_rare_options_are_folded(self):
        """The floating button chooses the photo, then computes; fineness and colours are in view; the other options are folded with a summary."""
        page = self.open_page(size=(360, 760))
        self.open_sheet(page)
        self.assertIn('Choisir une photo', page.inner_text('.pa-fab'))
        self.assertEqual(page.locator('[data-act="paori"]').count(), 0)
        self.assertIn('sans mystère', page.inner_text('.pa-more small'))
        page.set_input_files('.pa-ph0 input[data-in="pafile"]', self.photo)
        page.wait_for_selector('.pa-fab[data-act="pastart"]')
        self.assertIn('Calculer la page', page.inner_text('.pa-fab'))
        for sel in ('.pa-ph img', '[data-act="papre"][data-v="ultra"]', '[data-act="pacol"][data-v="99"]'):
            box = page.locator(sel).bounding_box()
            self.assertLess(box['y'] + box['height'], 760, sel)
        page.click('[data-act="pamore"]')
        page.click('[data-act="pacell"][data-v="9"]')
        self.assertIn('mystère 9 mm', page.inner_text('.pa-more small'))

    def test_the_last_settings_come_back_and_the_defaults_too(self):
        """A page made in « Précis », 20 colours, cells of 9 mm: the next sheet opens on them; « Réglages par défaut » goes back to Normal and 10."""
        page = self.open_page()
        self.open_sheet(page)
        page.click('[data-act="papre"][data-v="precise"]')
        page.click('[data-act="pacol"][data-v="20"]')
        page.click('[data-act="pamore"]')
        page.click('[data-act="pacell"][data-v="9"]')
        page.click('[data-act="pastock"]')
        page.set_input_files('.pa-ph0 input[data-in="pafile"]', self.photo)
        page.click('.pa-fab[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=120000)
        page.keyboard.press('Escape')
        page.click('[data-act="padrop"]')
        page.wait_for_selector('.sheet', state='detached')
        page.wait_for_timeout(400)
        page.click('.pj-cl[data-act="pa"]')
        for sel in ('[data-act="papre"][data-v="precise"]', '[data-act="pacol"][data-v="20"]', '[data-act="pacell"][data-v="9"]'):
            page.wait_for_selector(sel + '.on')
        page.click('[data-act="padefault"]')
        page.wait_for_selector('[data-act="papre"][data-v="normal"].on')
        page.wait_for_selector('[data-act="pacol"][data-v="10"].on')

    def test_the_previous_result_comes_back_and_can_be_compared(self):
        """« ← » keeps the result: the settings offer to come back to it; after a new page « Autre résultat » goes from one to the other with its settings; the one shown is saved."""
        page = self.open_page()
        self.make(page)
        first = page.inner_text('.pa-meta small')
        page.click('[data-act="paagain"]')
        page.wait_for_selector('[data-act="paret"]')
        page.click('[data-act="paret"]')
        page.wait_for_selector('.pa-done .pa-pg')
        self.assertEqual(page.inner_text('.pa-meta small'), first)
        page.click('[data-act="paagain"]')
        page.click('[data-act="pacol"][data-v="6"]')
        page.click('.pa-fab[data-act="pastart"]')
        page.wait_for_selector('.pa-done .pa-pg', timeout=120000)
        second = page.inner_text('.pa-meta small')
        self.assertNotEqual(first, second)
        self.assertIn('Normal', page.inner_text('.pa-alt small'))
        page.click('[data-act="paswap"]')
        page.wait_for_function("t => document.querySelector('.pa-meta small').innerText === t", arg=first)
        page.click('[data-act="paswap"]')
        page.wait_for_function("t => document.querySelector('.pa-meta small').innerText === t", arg=second)
        self.save(page)
        self.assertIn(second.split(' ·')[0], page.inner_text('[data-r="sub"]'))
