# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the numbers of the white zones of an A4 page can be hidden above the page without a new calculation, the choice follows into the project and its PDF, and can be changed there."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4

SRC = "fetch(document.querySelector('%s').src).then(r => r.text())"
OFF = 'class="mys-wn" display="none"'


class PageA4White(helpers.AppCase):
    """The switch above the page, then in the project."""

    @classmethod
    def setUpClass(cls):
        """Draws the photo (pure white paper: zones for the white marker)."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.photo = cls.dir + '/photo.png'
        fixtures.palette((255, 255, 255)).save(cls.photo)

    @classmethod
    def tearDownClass(cls):
        """Removes the photo."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    make = test_page_a4.PageA4.make
    save = test_page_a4.PageA4.save

    def pdf(self, page):
        """The bytes of the PDF of the open project."""
        with page.expect_download() as dl:
            page.click('[data-act="pjpdf"]')
        with open(dl.value.path(), 'rb') as fh:
            return fh.read()

    def test_white_numbers_hide_and_show(self):
        """Shown at first; hidden at a touch, kept in the project and its PDF; shown again there."""
        page = self.open_page()
        page.set_viewport_size({'width': 320, 'height': 700})
        self.make(page)
        self.assertEqual(page.get_attribute('.pa-wnb', 'aria-checked'), 'false')
        page.click('.pa-wnb')
        page.wait_for_selector('.pa-wnb[aria-checked="true"]')
        self.assertIn(OFF, page.evaluate(SRC % '.pa-done .pa-pg'))
        self.assertEqual(page.evaluate("localStorage.getItem('feutres-a4-white')"), '1')
        self.save(page)
        page.wait_for_selector('.pa-pj .pa-pg[src^="blob:"]')
        self.assertIn(OFF, page.evaluate(SRC % '.pa-pj .pa-pg'))
        hidden = self.pdf(page)
        page.click('.pa-wnb[data-act="pjwn"]')
        page.wait_for_selector('.pa-wnb[aria-checked="false"]')
        page.wait_for_function("fetch(document.querySelector('.pa-pj .pa-pg').src).then(r => r.text()).then(t => !t.includes('display=\"none\"'))")
        shown = self.pdf(page)
        self.assertEqual(len(hidden), len(shown))
        self.assertNotEqual(hidden, shown)
