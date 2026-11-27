# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: « Page A4 à colorier » turns a photo into a numbered page, which can be saved as a PDF or an SVG and kept as a project."""
import glob
import json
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
        page.click('[data-act="papre"][data-v="normal"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=90000)

    def test_a_photo_becomes_a_page_saved_as_pdf_and_svg(self):
        """The page shows, then the PDF and the SVG download as real files."""
        page = self.open_page()
        self.make(page)
        self.assertGreater(page.eval_on_selector('.pa-pg', 'e => e.decode().then(() => e.naturalWidth)'), 100)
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

    def test_the_calculation_runs_in_a_worker(self):
        """A Worker is started (the module is rebuilt from the page script), runs without error and gives the page itself, not the main thread."""
        page = self.open_page()
        page.evaluate("window.__w = [0, 0, 0]; const W = window.Worker; window.Worker = function (u) { const w = new W(u); window.__w[0]++; w.addEventListener('error', () => window.__w[1]++); w.addEventListener('message', e => { if (e.data.done) window.__w[2]++; }); return w; }; 0")
        self.make(page)
        self.assertEqual(page.evaluate('window.__w'), [1, 0, 1])
        with page.expect_download() as pdf:
            page.click('[data-act="papdf"]')
        with open(pdf.value.path(), 'rb') as fh:
            self.assertEqual(fh.read(5), b'%PDF-')

    @staticmethod
    def all_out():
        """A notebook stock where every marker of the catalogue that has a colour is épuisé."""
        stock = {}
        for path in glob.glob(helpers.ROOT + 'src/data/catalog/*/*.json'):
            with open(path) as fh:
                one = json.load(fh)
            stock.update({'%s:%s' % (one['id'], n): [0, 1, 0] for n in one.get('colors', {})})
        return stock

    def test_markers_out_of_stock_can_go_to_the_shopping_list(self):
        """With every marker épuisé, one button puts the ones the page uses on the list, then it disappears."""
        page = self.open_page(nb=helpers.notebook(s=self.all_out()))
        self.make(page)
        page.click('[data-act="pacart"]')
        page.wait_for_selector('[data-act="pacart"]', state='detached')
        page.wait_for_timeout(2500)                         # the notebook is saved a moment after a change
        self.assertGreater(page.evaluate("JSON.parse(localStorage.getItem('feutres-v1')).s ? Object.values(JSON.parse(localStorage.getItem('feutres-v1')).s).filter(v => v[2]).length : 0"), 5)
