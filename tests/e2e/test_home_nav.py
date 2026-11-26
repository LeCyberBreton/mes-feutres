# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the bottom bar is the only navigation (Projets, Collection, À racheter, Menu, with their numbers), and the picture button of Projets loads a picture, then asks what to make of it."""
import shutil
import tempfile

from PIL import Image

import helpers


class HomeNav(helpers.AppCase):
    """The bottom bar and the button of Projets."""

    def test_the_bar_switches_the_sections_and_counts(self):
        """No switch at the top; Projets and Collection are shown by the bar, with the number of projects and sets."""
        page = self.open_page()
        self.assertEqual(page.locator('.seg-b').count(), 0)
        self.assertEqual(page.locator('.bbar .scan').count(), 0)
        self.assertEqual(page.inner_text('[data-r="pron"]'), '0')
        self.assertGreater(int(page.inner_text('[data-r="coln"]')), 0)
        self.assertEqual(page.get_attribute('.bbar [data-k="col"]', 'aria-current'), 'page')
        self.assertTrue(page.is_visible('.fab[data-act="newset"]'))
        self.assertFalse(page.is_visible('.fab-pj'))
        page.click('.bbar [data-k="pro"]')
        self.assertEqual(page.get_attribute('.bbar [data-k="pro"]', 'aria-current'), 'page')
        self.assertIsNone(page.get_attribute('.bbar [data-k="col"]', 'aria-current'))
        self.assertTrue(page.is_visible('.fab-pj'))
        self.assertFalse(page.is_visible('.fab[data-act="newset"]'))
        page.click('.bbar [data-k="col"]')
        page.wait_for_selector('.pcard')
        self.assertEqual(self.errors, [])

    def test_the_picture_button_leads_to_an_a4_page(self):
        """Picture button, a photo, « Page A4 à colorier »: the sheet opens with the photo, ready to straighten."""
        folder = tempfile.mkdtemp(prefix='feutres-nav-')
        self.addCleanup(shutil.rmtree, folder, True)
        photo = folder + '/p.png'
        Image.new('RGB', (600, 800), (200, 120, 60)).save(photo)
        page = self.open_page()
        page.click('.bbar [data-k="pro"]')
        with page.expect_file_chooser() as chooser:
            page.click('.fab-pj')
        chooser.value.set_files(photo)
        page.wait_for_selector('.pjn-img img')
        self.assertEqual(page.locator('[data-act="pjnfind"], [data-act="pjnpa"]').count(), 2)
        page.click('[data-act="pjnpa"]')
        page.wait_for_selector('[data-act="pawarp"]')
        self.assertFalse(page.is_disabled('[data-act="pastart"]'))
        self.assertEqual(page.locator('.pjn-img').count(), 0)
