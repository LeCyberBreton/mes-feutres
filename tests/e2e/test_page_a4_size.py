# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the A4 page can combine ranges and choose the markers by size of area (gel for the small areas, acrylic for the large ones), with a threshold that can change."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4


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

    save = test_page_a4.PageA4.save

    def settings(self, page):
        """Opens the sheet (gel and acrylic are ticked from the start), chooses « Par taille » and gives the photo."""
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]')
        page.click('[data-act="pastock"]')
        page.click('[data-act="papre"][data-v="normal"]')
        self.assertEqual(page.locator('.pj-gam .sw[data-act="pagam"][aria-checked="true"]').count(), 2, 'gel and acrylic from the start')
        page.click('[data-act="pamode"][data-v="size"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')

    @staticmethod
    def slide(page, value):
        """Moves the threshold slider the way a finger does: input events, then a change."""
        page.eval_on_selector('.pa-size input[data-in="pasizeth"]', "(e, v) => { e.max = v; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }", str(value))

    def test_the_settings_offer_two_ranges_and_a_threshold(self):
        """« Par taille » shows the range of the small areas (gel) and the one of the large areas; the threshold comes after the calculation."""
        page = self.open_page(nb=helpers.notebook(p={'guangna-gel-hg': {'z': 1}}))
        self.settings(page)
        self.assertIn('Gel', page.inner_text('.pa-row:has-text("Petites zones")'))
        self.assertIn('Acryliques', page.inner_text('.pa-row:has-text("Grandes zones")'))
        self.assertEqual(page.locator('input[data-in="pasizeth"]').count(), 0)
        self.assertIn('après le calcul', page.inner_text('.pa-set'))

    def test_the_result_shows_the_whole_drawing_and_the_threshold_moves_the_areas(self):
        """The small zones are hatched on the page itself (no picture in colour), the counts follow the slider, the page is made again for the new threshold without a calculation, and it can only be saved once the sharing out is checked."""
        page = self.open_page(nb=helpers.notebook(p={'guangna-gel-hg': {'z': 1}}))
        self.settings(page)
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-hatch', timeout=120000)
        self.assertGreater(page.eval_on_selector('.pa-hatch', 'e => e.width'), 50)
        hb, pb = page.locator('.pa-hatch').bounding_box(), page.locator('.pa-done .pa-pg').bounding_box()
        self.assertTrue(pb['x'] <= hb['x'] and hb['x'] + hb['width'] <= pb['x'] + pb['width'] + 1)
        self.assertTrue(pb['y'] <= hb['y'] and hb['y'] + hb['height'] <= pb['y'] + pb['height'] + 1)
        self.assertEqual(page.get_attribute('.pa-fab', 'data-act'), 'pasplit')
        before = page.inner_text('[data-pa="count"]')
        self.slide(page, 1000000)
        page.wait_for_function("document.querySelector('.pa-size') && !document.querySelector('.pa-size').innerText.includes('Mise à jour')", timeout=60000)
        after = page.inner_text('[data-pa="count"]')
        self.assertNotEqual(before, after)
        self.assertIn('0 grande zone', after)
        page.click('.pa-fab[data-act="pasplit"]')
        page.wait_for_selector('.pa-hatch', state='detached')
        self.assertIn('Feutres répartis', page.inner_text('.pa-size'))
        page.click('[data-act="paunsplit"]')
        page.wait_for_selector('.pa-hatch')
        page.click('.pa-fab[data-act="pasplit"]')
        self.save(page)

    def test_the_project_keeps_the_ranges_of_the_page(self):
        """Saving keeps the two ranges, so the project opens on both."""
        page = self.open_page(nb=helpers.notebook(p={'guangna-gel-hg': {'z': 1}}))
        self.settings(page)
        page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-hatch', timeout=120000)
        page.click('.pa-fab[data-act="pasplit"]')
        self.save(page)
        page.wait_for_selector('.pjr')
        on = page.eval_on_selector_all('.pj-gam .sw[data-act="pjgam"]', "els => els.filter(e => e.getAttribute('aria-checked') === 'true').map(e => e.getAttribute('aria-label'))")
        self.assertEqual(on, ['Acryliques', 'Gel'])
