# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: counting markers, running out of one and finding it on the shopping list works, and survives a reload."""
import helpers


class Collection(helpers.AppCase):
    """The everyday use of the app."""

    def tiles(self, page):
        """The three counters of the home screen: épuisés, en réserve, à racheter."""
        return [int(page.inner_text('.tile.%s b' % k)) for k in ('out', 'res', 'buy')]

    def close_sheets(self, page, n):
        """Closes the n sheets on top with the Escape key."""
        for _ in range(n):
            page.keyboard.press('Escape')
            page.wait_for_timeout(350)

    def test_count_a_marker_then_run_out_of_it(self):
        """+ adds a spare in reserve; « Je ne l’ai plus » moves it to épuisé and to the shopping list; a reload keeps it all."""
        page = self.open_page(nb=helpers.notebook(s={'gn-360:600': [1, 0, 0]}))
        self.assertEqual(self.tiles(page), [0, 1, 0])
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="600"]')
        page.click('[data-act="adj"][data-d="1"]')
        self.assertEqual(page.inner_text('.stepper output'), '2')
        self.close_sheets(page, 2)
        self.assertIn('2 pièces', page.inner_text('.tile.res small'))
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="600"]')
        page.click('[data-act="out"]')
        self.close_sheets(page, 2)
        self.assertEqual(self.tiles(page), [1, 0, 1])
        self.assertEqual(page.inner_text('.bbar [data-r="cartn"]'), '1')
        page.reload()
        page.wait_for_selector('.bbar')
        self.assertEqual(self.tiles(page), [1, 0, 1])

    def test_the_shopping_list_opens_from_the_bar_and_from_the_tile(self):
        """Courses and the tile « À racheter » open the same list."""
        page = self.open_page(nb=helpers.notebook(s={'gn-360:601': [0, 1, 1]}))
        for selector in ('.bbar [data-k="cart"]', '.tile.buy'):
            page.click(selector)
            page.wait_for_selector('.sheet .li')
            self.assertEqual(page.locator('.sheet .li').count(), 1)
            self.close_sheets(page, 1)

    def test_search_finds_a_number(self):
        """Typing a number in the search box lists the sets that hold it."""
        page = self.open_page()
        page.fill('.homesearch input', '612')
        page.wait_for_selector('.dotb[data-num="612"]')
        self.assertGreaterEqual(page.locator('.dotb[data-num="612"]').count(), 1)


if __name__ == '__main__':
    import unittest
    unittest.main()
