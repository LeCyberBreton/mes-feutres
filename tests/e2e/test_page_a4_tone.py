# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the lines and numbers of an A4 page take a beige or grey tone, chosen above the page without a new calculation, kept for the next page, and changed again from the project (with « Annuler »)."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4

SRC = "fetch(document.querySelector('%s').src).then(r => r.text())"


class PageA4Tone(helpers.AppCase):
    """The six swatches above the page, then in the project."""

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

    def test_the_tone_changes_the_page_at_once_and_is_kept(self):
        """Medium beige at first; a swatch recolours the page with no calculation; the choice is kept on the device; the swatches fit on a narrow phone."""
        page = self.open_page()
        page.set_viewport_size({'width': 320, 'height': 700})
        page.evaluate("window.__w = 0; const W = window.Worker; window.Worker = function (u) { window.__w++; return new W(u); }; 0")
        self.make(page)
        self.assertEqual(page.get_attribute('.pa-tn[aria-checked="true"]', 'data-v'), 'b2')
        self.assertIn('stroke="#8a7352"', page.evaluate(SRC % '.pa-done .pa-pg'))
        row = page.locator('.pa-tone').bounding_box()
        self.assertLessEqual(row['height'], 48)
        self.assertLessEqual(row['x'] + row['width'], 320)
        page.click('.pa-tn[data-v="g3"]')
        page.wait_for_selector('.pa-tn[data-v="g3"][aria-checked="true"]')
        self.assertIn('stroke="#3d3d3d"', page.evaluate(SRC % '.pa-done .pa-pg'))
        self.assertEqual(page.evaluate('window.__w'), 1)
        self.assertEqual(page.evaluate("localStorage.getItem('feutres-a4-ink')"), 'g3')
        self.save(page)
        with page.expect_download() as dl:
            page.click('[data-act="pjpdf"]')
        with open(dl.value.path(), 'rb') as fh:
            self.assertIn(b'0.239 0.239 0.239 RG', fh.read())

    def test_the_project_changes_tone_and_undo_brings_it_back(self):
        """In the project the swatches rewrite the page, its files and its thumbnail; « Annuler » goes back; after a reload the page keeps its tone."""
        page = self.open_page()
        self.make(page)
        self.save(page)
        page.click('.pa-tn[data-act="pjtone"][data-v="b1"]')
        page.wait_for_function("document.querySelector('.pa-pj .pa-pg') && document.querySelector('[data-act=pjtone][data-v=b1]').getAttribute('aria-checked') === 'true'")
        page.wait_for_function("fetch(document.querySelector('.pa-pj .pa-pg').src).then(r => r.text()).then(t => t.includes('stroke=\"#b8a07e\"'))")
        page.click('#toast .tundo')
        page.wait_for_selector('[data-act="pjtone"][data-v="b2"][aria-checked="true"]')
        page.wait_for_function("fetch(document.querySelector('.pa-pj .pa-pg').src).then(r => r.text()).then(t => t.includes('stroke=\"#8a7352\"'))")
        page.click('.pa-tn[data-act="pjtone"][data-v="g2"]')
        page.wait_for_function("fetch(document.querySelector('.pa-pj .pa-pg').src).then(r => r.text()).then(t => t.includes('stroke=\"#666666\"'))")
        with page.expect_download() as dl:
            page.click('[data-act="pjpdf"]')
        with open(dl.value.path(), 'rb') as fh:
            self.assertIn(b'0.400 0.400 0.400 RG', fh.read())
        page.wait_for_timeout(2500)
        page.reload()
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pa-pj .pa-pg[src^="blob:"]')
        self.assertIn('stroke="#666666"', page.evaluate(SRC % '.pa-pj .pa-pg'))
        self.assertEqual(page.get_attribute('[data-act="pjtone"][aria-checked="true"]', 'data-v'), 'g2')

    def test_the_page_opens_up_close(self):
        """Touching the page opens it whole, then twice and four times as large."""
        page = self.open_page()
        self.make(page)
        page.click('.pa-done .pa-pv')
        page.wait_for_selector('.pa-zimg[src^="blob:"]')
        w1 = page.eval_on_selector('.pa-zimg', 'e => e.getBoundingClientRect().width')
        page.click('[data-act="pazoomz"][data-v="4"]')
        page.wait_for_selector('.pa-zbox.z4')
        self.assertGreater(page.eval_on_selector('.pa-zimg', 'e => e.getBoundingClientRect().width'), w1 * 3)
