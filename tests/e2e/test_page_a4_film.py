# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the page made from a photo can become a video of it colouring itself: made on the device, after a warning that it shows the solution, then saved as an MP4 file."""
import shutil
import struct
import tempfile

import fixtures
import helpers
import test_page_a4
from test_page_a4_halt import LOCKS


class PageA4Film(helpers.AppCase):
    """The button « Vidéo » of the result and its sheet."""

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

    def test_the_video_is_made_and_saved_as_an_mp4(self):
        """A question first; then the video, the screen kept on; the file is an MP4 of 1080 by 1920 and lasts 12 seconds."""
        page = self.open_page()
        page.evaluate(LOCKS)
        self.make(page)
        page.click('[data-act="pafilm"]')
        self.assertIn('montre la solution', page.inner_text('.pa-gate'))
        self.assertEqual(page.locator('.fm-pv canvas').count(), 0)
        page.click('[data-act="filmgo"]')
        page.wait_for_selector('.fm-pv canvas', timeout=30000)
        self.assertEqual(page.evaluate('window.__on'), 1)
        page.wait_for_selector('[data-act="filmsave"]', timeout=90000)
        with page.expect_download() as dl:
            page.click('[data-act="filmsave"]')
        self.assertTrue(dl.value.suggested_filename.endswith('.mp4'))
        with open(dl.value.path(), 'rb') as fh:
            data = fh.read()
        self.assertEqual(data[4:8], b'ftyp')
        head = data.index(b'mvhd') + 4
        self.assertEqual(struct.unpack('>II', data[head + 12:head + 20]), (30, 360))
        track = data.index(b'tkhd') + 4
        self.assertEqual(struct.unpack('>II', data[track + 76:track + 84]), (1080 << 16, 1920 << 16))
        page.click('[data-act="filmplay"]')
        self.assertEqual(page.inner_text('[data-act="filmplay"]'), 'Arrêter')
        page.click('[data-act="filmplay"]')
        self.assertEqual(page.inner_text('[data-act="filmplay"]'), 'Revoir')

    def test_closing_the_sheet_stops_the_video_and_the_page_is_still_there(self):
        """« Interrompre » goes back to the page to colour, and the video can be asked for again."""
        page = self.open_page()
        self.make(page)
        page.click('[data-act="pafilm"]')
        page.click('[data-act="filmgo"]')
        page.wait_for_selector('.fm-pv canvas', timeout=30000)
        page.click('.pjs-b [data-act="close"]')
        page.wait_for_selector('.fm-pv', state='detached')
        self.assertEqual(page.locator('.pa-pg').count(), 1)
        page.wait_for_timeout(400)
        page.click('[data-act="pafilm"]')
        page.wait_for_selector('[data-act="filmgo"]')

    def test_a_browser_that_cannot_make_it(self):
        """No button without an encoder; a message and « Réessayer » when the encoder refuses."""
        page = self.open_page()
        page.evaluate('window.__enc = window.VideoEncoder; delete window.VideoEncoder; 0')
        self.make(page)
        self.assertEqual(page.locator('[data-act="pasol"]').count(), 1)
        self.assertEqual(page.locator('[data-act="pafilm"]').count(), 0)
        page.evaluate('window.VideoEncoder = window.__enc; VideoEncoder.isConfigSupported = () => Promise.resolve({ supported: false }); 0')
        page.click('[data-act="patone"][data-v="g3"]')
        page.click('[data-act="pafilm"]')
        page.click('[data-act="filmgo"]')
        page.wait_for_selector('.pa-gate h3:has-text("pas pu être fabriquée")', timeout=30000)
        self.assertEqual(page.inner_text('[data-act="filmgo"]'), 'Réessayer')

    def test_the_code_comes_when_it_is_asked_for(self):
        """video.js is not loaded with the page; without a connection the app says so, and the next touch tries again."""
        page = self.open_page()
        self.make(page)
        loaded = "performance.getEntriesByType('resource').filter(e => e.name.includes('video.js')).length"
        self.assertEqual(page.evaluate(loaded), 0)
        page.context.route('**/video.js*', lambda route: route.abort())
        page.click('[data-act="pafilm"]')
        page.wait_for_selector('#toast.on:has-text("connexion")')
        self.errors.clear()                                 # the browser itself reports the request that was cut
        page.context.unroute('**/video.js*')
        page.click('[data-act="pafilm"]')
        page.wait_for_selector('[data-act="filmgo"]')
