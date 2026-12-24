# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the app opens in a few seconds when the network never answers (a VPN in airplane mode, a very weak network)."""
import time
import unittest

import helpers


class MuteNetwork(helpers.AppCase):
    """The server accepts the requests and says nothing."""

    def test_the_app_opens_from_its_copy_and_the_notebook_is_there(self):
        """In French and in English, in less than eight seconds; the notebook is the one saved before."""
        for locale in ('fr-FR', 'en-US'):
            page = self.open_page(locale=locale, nb=helpers.notebook(s={'gn-360:601': [3, 0, 0]}))
            page.wait_for_function('navigator.serviceWorker.controller !== null', timeout=15000)
            page.reload()
            page.wait_for_selector('.bbar')
            page.wait_for_timeout(1500)
            self.server.mute.set()
            start = time.monotonic()
            page.goto(self.server.url, timeout=20000, wait_until='commit')
            page.wait_for_selector('.bbar', timeout=20000)
            self.assertLess(time.monotonic() - start, 8, locale)
            self.assertEqual(page.evaluate("JSON.parse(localStorage.getItem('feutres-v1')).s['gn-360:601'][0]"), 3)
            self.server.mute.clear()


if __name__ == '__main__':
    unittest.main()
