# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a page scanned from the bottom bar is read the right way (exact for a screenshot, white balance for a photo), and the reading can be changed and undone."""
import shutil
import tempfile

import fixtures
import helpers

MID = '4785DA'                                              # between two custom markers that are 4 apart: a hesitation
CUSTOM = {'gn-360:600': '3F7FD9', 'gn-360:601': '4F8BDB'}
AUTO, EXACT = 'Photo · balance des blancs automatique', 'Capture d’écran ou PDF · couleurs exactes'


class Projects(helpers.AppCase):
    """Scanner, then « Lecture des couleurs »."""

    @classmethod
    def setUpClass(cls):
        """Draws the pictures: a screenshot, its photograph, and a screenshot with a colour between two markers."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.digital = fixtures.digital_page(cls.dir + '/digital.png')
        cls.photo = fixtures.photo_page(cls.dir + '/photo.png')
        cls.hesitation = fixtures.digital_page(cls.dir + '/hesitation.png', [MID] + fixtures.COLOURS[1:])

    @classmethod
    def tearDownClass(cls):
        """Removes the pictures."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    def scan(self, page, path):
        """Taps Scanner, gives the picture, waits for the colours; returns how they were read (the line of the card)."""
        with page.expect_file_chooser() as chooser:
            page.click('.bbar .scan')
        chooser.value.set_files(path)
        page.wait_for_selector('.pjr', timeout=30000)
        return page.inner_text('.pj-rh small')

    def reading(self, page):
        """The line of the card « Lecture des couleurs »."""
        return page.inner_text('.pj-rh small')

    def test_a_screenshot_is_read_exactly_and_a_photo_with_the_white_balance(self):
        """The first reading depends on the picture; a screenshot gives its colours exactly."""
        page = self.open_page()
        self.assertEqual(self.scan(page, self.digital), EXACT)
        self.assertEqual(page.locator('.pjr').count(), 12)
        self.assertEqual(page.eval_on_selector('.pjr .pj-src', 'e => getComputedStyle(e).backgroundColor'), 'rgb(232, 53, 43)')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(self.scan(page, self.photo), AUTO)
        self.assertEqual(page.locator('.pjr').count(), 12)

    def test_changing_the_source_reads_the_page_again_and_can_be_undone(self):
        """Photo, then Capture d’écran: the line changes; « Annuler » brings the first reading back."""
        page = self.open_page()
        self.scan(page, self.photo)
        page.click('.pj-rh')
        page.click('[data-act="pjsrc"][data-v="1"]')
        self.assertEqual(self.reading(page), EXACT)
        page.click('#toast .tundo')
        self.assertEqual(self.reading(page), AUTO)

    def test_no_correction_then_a_white_pointed_by_hand(self):
        """« Aucune » reads the colours as photographed; « Manuelle » waits for a tap on something white."""
        page = self.open_page()
        self.scan(page, self.photo)
        page.click('.pj-rh')
        page.click('[data-act="pjwb"][data-v="1"]')
        self.assertEqual(self.reading(page), 'Photo · sans correction')
        page.click('[data-act="pjwb"][data-v="2"]')
        self.assertIn('on', page.get_attribute('[data-act="pjwb"][data-v="2"]', 'class').split())
        self.assertIn('Touche une zone blanche', page.inner_text('.pj-rn'))
        page.click('.ph-cv', position={'x': 6, 'y': 6})
        self.assertEqual(self.reading(page), 'Photo · blanc choisi à la main')

    def test_a_hesitation_between_two_markers_opens_the_comparison(self):
        """The row says the second marker is almost as close; « Comparer » shows both; choosing one keeps it."""
        page = self.open_page(nb=helpers.notebook(c=CUSTOM))
        self.scan(page, self.hesitation)
        self.assertIn('presque aussi proche', page.inner_text('.pjr[data-i="0"] .pj-warn'))
        page.click('.pjr[data-i="0"] [data-act="pjcmp"]')
        page.wait_for_selector('.cmp-col [data-act="pjuse"]:not([disabled])')
        self.assertEqual(page.locator('.cmp-col').count(), 3)
        page.click('.cmp-col [data-act="pjuse"]:not([disabled])')
        page.wait_for_selector('.cmp', state='detached')
        self.assertEqual(page.locator('.pjr[data-i="0"] .pj-warn').count(), 0)


if __name__ == '__main__':
    import unittest
    unittest.main()
