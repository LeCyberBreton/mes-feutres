# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a calculation of « Page A4 à colorier » that the phone stopped in its sleep starts again when the screen comes back."""
import shutil
import tempfile

import fixtures
import helpers

SILENT_FIRST = ("window.__w = 0; const W = window.Worker; window.Worker = function (u) { const w = new W(u);"
                " if (++window.__w === 1) w.postMessage = () => {}; return w; }; 0")


class PageA4Sleep(helpers.AppCase):
    """The first Worker never answers, as if the phone had stopped it."""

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

    def test_a_silent_calculation_starts_again_when_the_screen_comes_back(self):
        """After the screen comes back, a silent calculation is started again in a new Worker and gives the page."""
        page = self.open_page()
        page.evaluate(SILENT_FIRST)
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="normal"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-busy')
        page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
        page.wait_for_selector('.pa-pg', timeout=90000)
        self.assertEqual(page.evaluate('window.__w'), 2)

    def test_the_cancel_button_answers_at_once(self):
        """« Interrompre le calcul » brings the settings back while the Worker computes."""
        page = self.open_page()
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="ultra"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.click('[data-act="pacancel"]', timeout=2000)
        page.wait_for_selector('[data-act="pastart"]', timeout=2000)
        self.assertEqual(page.locator('.pa-busy').count(), 0)
