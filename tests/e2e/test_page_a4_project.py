# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a project made from a « Page A4 à colorier » shows the blank page, saves it again and reads its colours from the page legend; a phone downloads the files."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4

PHONE = """Object.defineProperty(navigator, 'userAgent', { get: () => 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/120 Mobile' });
window.__shared = 0; navigator.canShare = () => true; navigator.share = () => { window.__shared++; return Promise.resolve(); }; 0"""


class PageA4Project(helpers.AppCase):
    """From the page to its project, then back to the page from the strip of projects."""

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

    def test_an_android_phone_downloads_the_files_instead_of_sharing_them(self):
        """Where the share sheet cannot save on the device, the PDF and the SVG are downloaded."""
        page = self.open_page()
        self.make(page)
        self.save(page)
        page.evaluate(PHONE)
        for act, head in (('pjpdf', b'%PDF-'), ('pjsvg', b'<svg')):
            with page.expect_download() as dl:
                page.click('[data-act="%s"]' % act)
            with open(dl.value.path(), 'rb') as fh:
                self.assertIn(head, fh.read(400))
        self.assertEqual(page.evaluate('window.__shared'), 0)

    def test_the_project_shows_the_blank_page_and_saves_it_again(self):
        """The project opens on the page (not the photo), with its numbered colours, and saves the PDF and the SVG again."""
        page = self.open_page()
        self.make(page)
        n = len(page.eval_on_selector('.pa-pg', 'e => e.src'))
        self.save(page)
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.wait_for_timeout(400)
        self.assertTrue(page.eval_on_selector('.pj-card img', 'e => e.src.startsWith("data:image/jpeg")'))
        page.click('.pj-card')
        page.wait_for_selector('.pa-pj .pa-pg[src^="blob:"]')
        self.assertGreater(n, 0)
        self.assertGreater(page.eval_on_selector('.pa-pj .pa-pg', 'e => e.decode().then(() => e.naturalWidth)'), 100)
        self.assertGreater(page.locator('.pjr').count(), 2)
        self.assertEqual(page.inner_text('.pjr .pj-no >> nth=0'), '1')
        for act, head in (('pjpdf', b'%PDF-'), ('pjsvg', b'<svg')):
            with page.expect_download() as dl:
                page.click('[data-act="%s"]' % act)
            with open(dl.value.path(), 'rb') as fh:
                self.assertIn(head, fh.read(400))
        page.click('.pj-rh')
        self.assertIn('Palette du coloriage', page.inner_text('.pj-rh small'))
        self.assertEqual(page.locator('.pa-key').count(), page.locator('.pjr').count())
        page.click('.pa-pj .pa-pv')
        page.wait_for_selector('.pa-zimg[src^="blob:"]')
