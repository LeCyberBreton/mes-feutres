# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: when a new version of the app is published, the page that is open says so once, and offers to reload."""
import os
import random
import re
import shutil
import tempfile
import time

import helpers

UPDATE = "navigator.serviceWorker.getRegistration().then(r => r.update())"


class Update(helpers.AppCase):
    """The banner « Nouvelle version disponible »; it works on a copy of the site, whose service worker the tests change."""

    @classmethod
    def setUpClass(cls):
        """Copies the built site into a temporary folder and serves that copy."""
        cls.tmp, cls.clock = tempfile.mkdtemp(prefix='feutres-upd-'), time.time()
        cls.folder = cls.tmp + '/site'
        shutil.copytree(helpers.site(), cls.folder)
        with open(cls.folder + '/sw.js', encoding='utf-8') as f:
            cls.original = f.read()
        super().setUpClass()

    @classmethod
    def tearDownClass(cls):
        """Removes the copy."""
        super().tearDownClass()
        shutil.rmtree(cls.tmp, True)

    def setUp(self):
        """Every test starts from the service worker that was built with the page."""
        super().setUp()
        self.write_worker(self.original)

    def write_worker(self, text):
        """Replaces the service worker file of the served site. Each version gets a later modification time: the server
        answers « not modified » when the time did not move by a whole second, and the browser would not see the change."""
        with open(self.folder + '/sw.js', 'w', encoding='utf-8') as f:
            f.write(text)
        type(self).clock += 5
        os.utime(self.folder + '/sw.js', (self.clock, self.clock))

    def publish(self, page):
        """Publishes « a new version » (another build number in the worker) and makes the browser look for it."""
        build = '%08x' % random.getrandbits(32)
        self.write_worker(re.sub(r'feutres-[0-9a-f]{8}', 'feutres-' + build, self.original).replace(re.search(r"build: '([0-9a-f]{8})'", self.original).group(1), build))
        page.evaluate(UPDATE)

    def controlled(self):
        """A page that its service worker controls: the first worker has taken over."""
        page = self.open_page()
        page.wait_for_function('navigator.serviceWorker.controller !== null', timeout=15000)
        self.assertEqual(page.locator('.upd').count(), 0)
        return page

    def test_a_new_version_shows_the_banner_and_later_hides_it(self):
        """The banner has its text and two buttons; « Plus tard » takes it away."""
        page = self.controlled()
        self.publish(page)
        page.wait_for_selector('.upd', timeout=15000)
        self.assertIn('Nouvelle version disponible', page.inner_text('.upd'))
        page.click('.upd [data-act="updno"]')
        page.wait_for_selector('.upd', state='detached')

    def test_the_banner_comes_once_per_visit(self):
        """A second new version, after « Plus tard », does not bring it back."""
        page = self.controlled()
        self.publish(page)
        page.wait_for_selector('.upd', timeout=15000)
        page.click('.upd [data-act="updno"]')
        self.publish(page)
        page.wait_for_timeout(2500)
        self.assertEqual(page.locator('.upd').count(), 0)

    def test_reload_loads_the_page_again(self):
        """« Recharger » navigates to the same address."""
        page = self.controlled()
        self.publish(page)
        page.wait_for_selector('.upd', timeout=15000)
        with page.expect_navigation():
            page.click('.upd [data-act="updgo"]')
        page.wait_for_selector('.bbar')


if __name__ == '__main__':
    import unittest
    unittest.main()
