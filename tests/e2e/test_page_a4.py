# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: « Ma photo mystère » turns a photo into a numbered page, which can be saved as a PDF or an SVG and kept as a project."""
import shutil
import tempfile

import fixtures
import helpers


class PageA4(helpers.AppCase):
    """From the Projets tab: settings, photo, calculation, result."""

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

    def make(self, page):
        """Opens the sheet from the Projets tab, gives the photo and waits for the page (stock switch off: the empty notebook owns nothing)."""
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]')
        page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="normal"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=90000)

    def save(self, page):
        """Saves the page with the floating button: the sheet closes and the project opens on its page."""
        page.click('.pa-fab[data-act="paproj"]')
        page.wait_for_selector('.pa-pj .pa-pg[src^="blob:"]')

    def test_a_photo_becomes_a_page_saved_as_pdf_and_svg(self):
        """The page shows, then the PDF and the SVG download as real files."""
        page = self.open_page()
        self.make(page)
        self.assertGreater(page.eval_on_selector('.pa-pg', 'e => e.decode().then(() => e.naturalWidth)'), 100)
        self.save(page)
        with page.expect_download() as pdf:
            page.click('[data-act="pjpdf"]')
        with open(pdf.value.path(), 'rb') as fh:
            data = fh.read()
        self.assertEqual(data[:5], b'%PDF-')
        self.assertIn(b'0.541 0.451 0.322 RG', data)
        with page.expect_download() as svg:
            page.click('[data-act="pjsvg"]')
        with open(svg.value.path(), 'rb') as fh:
            text = fh.read()
        self.assertIn(b'<svg', text[:400])
        self.assertIn(b'class="mys-ink" fill="none" stroke="#8a7352"', text)

    def test_the_page_can_be_kept_as_a_project_and_the_sheet_closes_cleanly(self):
        """The floating button adds a project and opens it; Échap closes it."""
        page = self.open_page()
        self.make(page)
        self.save(page)
        self.assertEqual(page.locator('.pa-fab').count(), 0)
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(page.locator('.pj-card').count(), 1)
        self.assertIn('Photo mystère', page.inner_text('.pj-card b'))

    def test_the_english_page_speaks_english(self):
        """The title and the floating button are translated."""
        page = self.open_page(locale='en-US')
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        self.assertIn('My mystery photo', page.inner_text('.sh-title h2'))
        self.assertEqual(page.inner_text('.pa-fab').strip(), 'Choose a photo')

    def test_the_calculation_runs_in_a_worker(self):
        """A Worker is started (the module is rebuilt from the page script), runs without error and gives the page itself, not the main thread."""
        page = self.open_page()
        page.evaluate("window.__w = [0, 0, 0]; const W = window.Worker; window.Worker = function (u) { const w = new W(u); window.__w[0]++; w.addEventListener('error', () => window.__w[1]++); w.addEventListener('message', e => { if (e.data.done) window.__w[2]++; }); return w; }; 0")
        self.make(page)
        self.assertEqual(page.evaluate('window.__w'), [1, 0, 1])
        self.save(page)
        with page.expect_download() as pdf:
            page.click('[data-act="pjpdf"]')
        with open(pdf.value.path(), 'rb') as fh:
            self.assertEqual(fh.read(5), b'%PDF-')
