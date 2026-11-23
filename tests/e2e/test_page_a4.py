# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: « Page A4 à colorier » turns a photo into a numbered page, which can be saved as a PDF or an SVG and kept as a project."""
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
        page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="fast"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=90000)

    def test_a_photo_becomes_a_page_saved_as_pdf_and_svg(self):
        """The page shows, then the PDF and the SVG download as real files."""
        page = self.open_page()
        self.make(page)
        self.assertGreater(page.eval_on_selector('.pa-pg', 'e => e.naturalWidth'), 100)
        with page.expect_download() as pdf:
            page.click('[data-act="papdf"]')
        with open(pdf.value.path(), 'rb') as fh:
            self.assertEqual(fh.read(5), b'%PDF-')
        with page.expect_download() as svg:
            page.click('[data-act="pasvg"]')
        with open(svg.value.path(), 'rb') as fh:
            self.assertIn(b'<svg', fh.read(400))

    def test_the_page_can_be_kept_as_a_project_and_the_sheet_closes_cleanly(self):
        """« Créer un projet » adds a project to the strip; Échap closes the sheet."""
        page = self.open_page()
        self.make(page)
        page.click('[data-act="paproj"]')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(page.locator('.pj-card').count(), 1)
        self.assertIn('Page A4', page.inner_text('.pj-card b'))

    def test_the_english_page_speaks_english(self):
        """The title and the start button are translated."""
        page = self.open_page(locale='en-US')
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        self.assertIn('A4 coloring page', page.inner_text('.sh-title h2'))
        self.assertEqual(page.inner_text('[data-act="pastart"]'), 'Create the page')
