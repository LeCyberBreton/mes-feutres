# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a calculation is never stopped by a stray touch, and the screen stays on during it and while the page or its solution is shown."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4

CROSS = '.sheet [data-act="close"]'
# a Worker that never answers: the calculation lasts as long as the test needs
SILENT = "Worker.prototype.postMessage = () => {}; 0"
# counts the screen locks held (window.__on)
LOCKS = ("window.__on = 0; Object.defineProperty(navigator, 'wakeLock', { value: { request() { window.__on++; let gone = () => {};"
         " return Promise.resolve({ addEventListener(n, f) { gone = f; }, release() { window.__on--; gone(); return Promise.resolve(); } }); } } }); 0")


class PageA4Halt(helpers.AppCase):
    """The question put during the calculation, and the screen lock."""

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

    save = test_page_a4.PageA4.save

    def start(self, page):
        """Opens the sheet, gives the photo and starts the calculation."""
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]'); page.click('[data-act="pastock"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-busy')

    def test_every_way_of_closing_asks_and_the_calculation_goes_on(self):
        """Cross, Escape, dimmed background and back button ask; « Continuer » keeps the calculation; « Arrêter et fermer » closes."""
        page = self.open_page()
        page.evaluate(SILENT)
        self.start(page)
        ways = (lambda: page.click(CROSS), lambda: page.keyboard.press('Escape'),
                lambda: page.mouse.click(5, 5), lambda: page.evaluate('history.back()'))
        for way in ways:
            way()
            page.wait_for_selector('[data-act="pahalt"]')
            self.assertEqual(page.locator('.pa-busy').count(), 1)
            page.click('.btn[data-act="close"]')
            page.wait_for_selector('[data-act="pahalt"]', state='detached')
            page.wait_for_timeout(400)
            self.assertEqual(page.locator('.pa-busy').count(), 1)
        page.mouse.click(5, 5)
        page.click('[data-act="pahalt"]')
        page.wait_for_selector('.sheet', state='detached')

    def test_the_question_goes_away_when_the_page_is_ready(self):
        """The calculation ends behind the question: the page shows, with nothing over it."""
        page = self.open_page()
        self.start(page)
        page.keyboard.press('Escape')
        page.wait_for_selector('.pa-pg', timeout=90000)
        self.assertEqual(page.locator('.sheet').count(), 1)

    def test_leaving_the_app_asks_only_during_a_calculation(self):
        """The browser is told to ask before the page is left, during a calculation and not before."""
        page = self.open_page()
        page.evaluate(SILENT)
        ask = "!window.dispatchEvent(new Event('beforeunload', { cancelable: true }))"
        self.assertFalse(page.evaluate(ask))
        self.start(page)
        self.assertTrue(page.evaluate(ask))

    def test_the_screen_stays_on_from_the_calculation_to_the_solution(self):
        """One lock during the calculation, on the page, its project, its solution; none once all is closed."""
        page = self.open_page()
        page.evaluate(LOCKS)
        self.start(page)
        self.assertEqual(page.evaluate('window.__on'), 1)
        self.assertIn('L’écran reste allumé', page.inner_text('.pa-busy'))
        page.wait_for_selector('.pa-pg', timeout=90000)
        self.assertEqual(page.evaluate('window.__on'), 1)
        self.save(page)
        self.assertEqual(page.evaluate('window.__on'), 1)
        page.click('[data-act="pjsol"]'); page.click('[data-act="pasolyes"]')
        page.wait_for_selector('.pa-sol img[src^="blob:"]')
        self.assertEqual(page.evaluate('window.__on'), 1)
        page.keyboard.press('Escape')
        page.wait_for_selector('.pa-sol', state='detached')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(page.evaluate('window.__on'), 0)
