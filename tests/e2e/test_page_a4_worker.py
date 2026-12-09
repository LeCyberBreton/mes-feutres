# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the Worker of « Page A4 à colorier » answers « Interrompre » at once, is kept for the next calculation, and a calculation the phone stopped in its sleep starts again."""
import shutil
import tempfile

import fixtures
import helpers

SILENT_FIRST = ("window.__w = 0; const W = window.Worker; window.Worker = function (u) { const w = new W(u);"
                " if (++window.__w === 1) w.postMessage = () => {}; return w; }; 0")


class PageA4Worker(helpers.AppCase):
    """Life of the Worker."""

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
        """The first Worker never answers, as if the phone had stopped it: after the screen comes back, the calculation starts again in a new Worker and gives the page."""
        page = self.open_page()
        page.evaluate(SILENT_FIRST)
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]'); page.click('[data-act="pastock"]')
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
        page.click('[data-act="pamore"]'); page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="ultra"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.click('[data-act="pacancel"]', timeout=2000)
        page.wait_for_selector('[data-act="pastart"]', timeout=2000)
        self.assertEqual(page.locator('.pa-busy').count(), 0)

    def test_the_worker_is_kept_for_the_next_calculation(self):
        """A second calculation (another number of colours) reuses the Worker of the first one."""
        page = self.open_page()
        page.evaluate("window.__w = 0; const W = window.Worker; window.Worker = function (u) { window.__w++; return new W(u); }; 0")
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]'); page.click('[data-act="pastock"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=60000)
        page.click('[data-act="paagain"]')
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=60000)
        self.assertEqual(page.evaluate('window.__w'), 1)

    def page_svg(self, script):
        """The SVG of a « Précis » page made after running script in the page, and the Workers started."""
        page = self.open_page()
        workers = []
        page.on('worker', lambda w: workers.append(w))
        page.evaluate(script)
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]'); page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="precise"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=120000)
        return page.evaluate("fetch(document.querySelector('.pa-pg').src).then(r => r.text())"), len(workers)

    def test_the_smoothing_by_bands_gives_the_same_page(self):
        """With eight processors the smoothing is shared with helper Workers; the page is the one made alone."""
        alone, one = self.page_svg("const P = Worker.prototype.postMessage; Worker.prototype.postMessage ="
                                   " function (m, t) { if (m && m.boot != null) return; return P.call(this, m, t); }; 0")
        shared, many = self.page_svg("Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 }); 0")
        self.assertEqual((one, many), (1, 4))
        self.assertEqual(shared, alone)
