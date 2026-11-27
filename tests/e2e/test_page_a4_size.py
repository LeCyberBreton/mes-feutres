# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the A4 page can combine ranges and choose the markers by size of area (gel for the small areas, acrylic for the large ones), with a threshold that can change."""
import shutil
import tempfile

import fixtures
import helpers


class PageA4Size(helpers.AppCase):
    """From the settings to the result of a page made by size."""

    @classmethod
    def setUpClass(cls):
        """Draws the photo."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.photo = fixtures.photo_page(cls.dir + '/photo.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the picture."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    def settings(self, page):
        """Opens the sheet, ticks the gel range next to acrylic, chooses « Par taille » and gives the photo."""
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="normal"]')
        page.click('.pj-gam .sw[data-act="pagam"][data-v="gel"]')
        page.click('[data-act="pamode"][data-v="size"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')

    @staticmethod
    def slide(page, value):
        """Moves the threshold slider the way a finger does: input events, then a change."""
        page.eval_on_selector('.pa-size input[data-in="pasizeth"]', "(e, v) => { e.max = v; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }", str(value))

    def test_the_settings_offer_two_ranges_and_a_threshold(self):
        """« Par taille » shows the range of the small areas (gel), the one of the large areas, and the threshold."""
        page = self.open_page()
        self.settings(page)
        self.assertIn('Gel', page.inner_text('.pa-row:has-text("Petites zones")'))
        self.assertIn('Acryliques', page.inner_text('.pa-row:has-text("Grandes zones")'))
        self.assertEqual(page.input_value('input[data-in="pasizeth"]'), '200')
        page.click('[data-act="pamode"][data-v="color"]')
        self.assertEqual(page.locator('input[data-in="pasizeth"]').count(), 0)

    def test_the_result_shows_the_whole_drawing_and_the_threshold_moves_the_areas(self):
        """The picture is drawn, the counts follow the slider, and the page is made again for the new threshold without a calculation."""
        page = self.open_page()
        self.settings(page)
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-szc', timeout=120000)
        self.assertGreater(page.eval_on_selector('.pa-szc', 'e => e.width'), 50)
        before = page.inner_text('[data-pa="count"]')
        self.slide(page, 1000000)
        page.wait_for_function("document.querySelector('.pa-size') && !document.querySelector('.pa-size').innerText.includes('Mise à jour')", timeout=60000)
        after = page.inner_text('[data-pa="count"]')
        self.assertNotEqual(before, after)
        self.assertIn('0 grande zone', after)
        self.assertEqual(page.locator('.pa-size .pa-szc').count(), 1)
        with page.expect_download() as pdf:
            page.click('[data-act="papdf"]')
        with open(pdf.value.path(), 'rb') as fh:
            self.assertEqual(fh.read(5), b'%PDF-')

    def test_the_project_keeps_the_ranges_of_the_page(self):
        """« Créer un projet » keeps the two ranges, so the project opens on both."""
        page = self.open_page()
        self.settings(page)
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-szc', timeout=120000)
        page.click('[data-act="paproj"]')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        on = page.eval_on_selector_all('.pj-gam .sw[data-act="pjgam"]', "els => els.filter(e => e.getAttribute('aria-checked') === 'true').map(e => e.getAttribute('aria-label'))")
        self.assertEqual(on, ['Acryliques', 'Gel'])
