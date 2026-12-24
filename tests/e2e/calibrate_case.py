# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Shared by the tests of « Mesurer ma gamme »: a set of your own, the photo of strokes and the colours the notebook holds."""
import json
import os
import tempfile

import fixtures
import helpers

MINE = {'p': {'mine': {'b': 'Ma marque', 'n': 'Marqueurs acryliques'}}, 'e': {'mine1': {'p': 'mine', 'n': 'Mes 12', 'u': '1-12'}}}
INKS = fixtures.COLOURS


def close(a, b, tolerance=10):
    """True when two "RRGGBB" colours differ by at most `tolerance` on every channel."""
    return all(abs(int(a[i:i + 2], 16) - int(b[i:i + 2], 16)) <= tolerance for i in (0, 2, 4))


class CalibrateCase(helpers.AppCase):
    """A test case that can reach the first screen of « Mesurer ma gamme », give it a photo and read what was saved."""

    def start(self, nb=None, **more):
        """Opens the app on a notebook with the set « Mes 12 » and goes to the first screen of « Mesurer ma gamme »."""
        page = self.open_page(nb=nb or helpers.notebook(**dict(MINE, **more)))
        page.click('[data-act="hmenu"]')
        page.click('.mi:has-text("Mesurer ma gamme")')
        page.click('.mi:has-text("Mes 12")')
        page.wait_for_selector('[data-act="calpick"]')
        return page

    def photograph(self, page, wait='.cal-row', **kw):
        """Gives the photo of the strokes (see fixtures.strokes_page) and waits for `wait`."""
        path = os.path.join(tempfile.mkdtemp(), 'strokes.png')
        fixtures.strokes_page(path, **kw)
        with page.expect_file_chooser() as chooser:
            page.click('[data-act="calpick"]')
        chooser.value.set_files(path)
        page.wait_for_selector(wait, timeout=30000)

    def colours(self, page):
        """The colours of their own that the notebook holds, by marker (an emptied one is a colour given back)."""
        page.wait_for_timeout(700)
        return {k: v for k, v in json.loads(page.evaluate("localStorage.getItem('feutres-v1')")).get('c', {}).items() if v}
