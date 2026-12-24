# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: « Par gamme » shows the closest marker of every range, whether you own it or could buy it."""
import helpers

GONE = {'e': {'fl-164': {'z': 1}}, 'p': {'flysea-zx1805': {'z': 1}}}
PURPLE = 'D071CD'


class RangeView(helpers.AppCase):
    """The menu entry « Équivalences entre gammes », the three filters and the purchase menu of a set you do not have."""

    def open_range(self, **parts):
        """Opens the view from the menu with the colour of a Flysea marker; returns the page."""
        page = self.open_page(nb=helpers.notebook(**parts))
        page.click('[data-act="hmenu"]')
        page.click('.mi:has-text("Équivalences entre gammes")')
        page.wait_for_selector('input[data-in="hex"]')
        page.fill('input[data-in="hex"]', PURPLE)
        page.keyboard.press('Tab')
        page.wait_for_selector('.rg-ctl')
        page.wait_for_selector('.rg-ctl ~ .glabel')
        return page

    def test_every_range_shows_its_closest_marker(self):
        """With the Flysea set in the collection, its marker is the identical one; the other ranges follow."""
        page = self.open_range()
        text = page.inner_text('[data-r="fres"]')
        self.assertIn('Flysea', text)
        self.assertGreaterEqual(page.locator('.rg-ctl ~ .glabel').count(), 1)

    def test_the_markers_of_a_removed_set_are_marked_to_buy(self):
        """Once the set is removed, « Tout » still shows it, marked « à acheter »; « Que j’ai » hides it; « À acheter » keeps only it."""
        page = self.open_range(**GONE)
        self.assertIn('à acheter', page.inner_text('[data-r="fres"] .nb.buy'))
        page.click('[data-act="fown"][data-v="mine"]')
        self.assertEqual(page.locator('.nb.buy').count(), 0)
        page.click('[data-act="fown"][data-v="buy"]')
        self.assertGreaterEqual(page.locator('.nb.buy').count(), 1)
        self.assertEqual(page.locator('.nb:not(.buy)').count(), 0)

    def test_touching_a_marker_to_buy_opens_the_purchase_menu(self):
        """The menu offers to put the set on the list or to say you have it."""
        page = self.open_range(**GONE)
        page.click('.nb.buy .dot')
        menu = page.inner_text('#layers > .scrim:last-child')
        self.assertIn('liste de courses', menu)
        self.assertIn('Je l’ai', menu)


if __name__ == '__main__':
    import unittest
    unittest.main()
