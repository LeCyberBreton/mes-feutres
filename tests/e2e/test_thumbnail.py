# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the thumbnail of a project opens enlarged when it is touched, and one tap brings the project back."""
import base64
import io
import shutil
import tempfile

import fixtures
import helpers
from PIL import Image


def old_thumbnail():
    """A thumbnail as the earlier versions kept it: a JPEG of 150 pixels."""
    buf = io.BytesIO()
    Image.new('RGB', (150, 100), (200, 80, 60)).save(buf, 'JPEG', quality=50)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()


class Thumbnail(helpers.AppCase):
    """From the project sheet."""

    @classmethod
    def setUpClass(cls):
        """Draws a photograph of a palette."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.photo = fixtures.photo_page(cls.dir + '/photo.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the picture."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    def reopen(self, page):
        """Closes the project, reloads the app (the photo leaves the memory) and opens the project again."""
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.wait_for_timeout(400)                          # closing the last sheet goes back in the history: let it end before reloading
        page.reload()
        page.wait_for_selector('.bbar')
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')

    def test_the_stored_thumbnail_is_larger_and_light(self):
        """While the photo is in memory the photo itself is shown; once saved the thumbnail is about 360 pixels and under 36 000 characters."""
        page = self.open_page()
        self.scan(page, self.photo)
        self.assertEqual(page.locator('.pj-tb').count(), 0)
        self.reopen(page)
        stored = page.evaluate("(() => { const j = JSON.parse(localStorage.getItem('feutres-v1')).j; return Object.values(j)[0].t; })()")
        self.assertLessEqual(len(stored), 36000)
        self.assertGreaterEqual(page.eval_on_selector('.pj-tb img', 'e => e.decode().then(() => e.naturalWidth)'), 240)

    def test_touching_the_thumbnail_shows_it_large_and_a_tap_closes_it(self):
        """The enlarged picture fills the sheet; a tap, the cross and Escape all bring the project back."""
        page = self.open_page()
        self.scan(page, self.photo)
        self.reopen(page)
        small = page.eval_on_selector('.pj-tb img', 'e => e.getBoundingClientRect().width')
        self.assertEqual(page.get_attribute('.pj-tb', 'aria-label'), 'Agrandir la photo')
        for close in (lambda: page.click('.pj-big'), lambda: page.click('#layers > .scrim:last-child [data-act="close"]'), lambda: page.keyboard.press('Escape')):
            page.click('.pj-tb')
            page.wait_for_selector('.pj-big img')
            self.assertGreater(page.eval_on_selector('.pj-big img', 'e => e.getBoundingClientRect().width'), 4 * small)
            close()
            page.wait_for_selector('.pj-big', state='detached')
            self.assertEqual(page.locator('.pjr').count(), 12)

    def test_a_thumbnail_kept_by_an_earlier_version_is_enlarged_too(self):
        """A 150-pixel thumbnail still opens (it is only less sharp)."""
        project = {'n': 'Ancien projet', 'st': 0, 'at': 1, 't': old_thumbnail(), 'p': [['E8352B', '', 100, 100]]}
        page = self.open_page(nb=helpers.notebook(j={'old': project}))
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.click('.pj-tb')
        page.wait_for_selector('.pj-big img')
        self.assertEqual(page.eval_on_selector('.pj-big img', 'e => e.decode().then(() => e.naturalWidth)'), 150)
        self.assertIn('Ancien projet', page.inner_text('#layers > .scrim:last-child h2'))


if __name__ == '__main__':
    import unittest
    unittest.main()
