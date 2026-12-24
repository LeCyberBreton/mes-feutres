# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a project can be shared as a picture made on the device: a preview first, with or without the thumbnail and the progress, then the apps of the phone or a PNG file."""
import shutil
import struct
import tempfile

import fixtures
import helpers
import test_page_a4


class ProjectShare(helpers.AppCase):
    """« Partager en image » from a page project."""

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

    @staticmethod
    def height(page):
        """The height of the picture shown, once loaded."""
        return page.eval_on_selector('.pjs-pv img', 'e => e.decode().then(() => e.naturalHeight)')

    def test_the_picture_is_previewed_then_saved_as_a_png(self):
        """The preview comes, the switches draw it again (smaller without the thumbnail), and the file is a PNG 1080 px wide."""
        page = self.open_page()
        self.make(page)
        self.save(page)
        page.locator('.pj-ck').first.click()
        page.click('[data-act="pjshare"]')
        page.wait_for_selector('.pjs-pv img[src^="blob:"]')
        self.assertEqual(page.get_attribute('[data-act="pjshareprog"]', 'aria-checked'), 'true')
        with_pic = self.height(page)
        src = page.get_attribute('.pjs-pv img', 'src')
        page.click('[data-act="pjsharepic"]')
        page.wait_for_function("s => { const i = document.querySelector('.pjs-pv img'); return i && i.src !== s; }", arg=src)
        self.assertLess(self.height(page), with_pic)
        with page.expect_download() as dl:
            page.click('[data-act="pjsharesave"]')
        self.assertTrue(dl.value.suggested_filename.startswith('mes-feutres-photo-mystere'))
        shutil.copy(dl.value.path(), '/tmp/share-test.png')
        with open(dl.value.path(), 'rb') as fh:
            head = fh.read(24)
        self.assertEqual(head[:8], b'\x89PNG\r\n\x1a\n')
        self.assertEqual(struct.unpack('>I', head[16:20])[0], 1080)
