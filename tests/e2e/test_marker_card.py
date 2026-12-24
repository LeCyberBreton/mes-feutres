# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the card of a marker shows its colour in large, its stock, « Je ne l'ai plus » and « À acheter »; the rest waits under « Plus ». Above the dots of a set, one touch on a colour keeps that family."""
import helpers

STOCK = {'gn-360:601': [0, 1, 0], 'gn-360:602': [1, 0, 0]}


class MarkerCard(helpers.AppCase):
    """The card of a marker and the row of colours."""

    def open_set(self):
        """The sheet of the set of 360, with a marker out of stock, a favourite and a note."""
        page = self.open_page(nb=helpers.notebook(s=STOCK, m={'gn-360:602': {'n': 'Parfait pour les ciels', 'f': 1}}))
        page.click('.pcard:has-text("360")')
        return page

    def test_the_card_says_the_essential_and_plus_unfolds_the_rest(self):
        """Name of the colour, note and star on top; the rest hidden, then shown, and it stays unfolded on the next marker."""
        page = self.open_set()
        page.click('.dotb[data-num="602"]')
        self.assertEqual(page.inner_text('.mk-top h3').strip(), 'Turquoise')
        self.assertEqual(page.locator('.mk-top h3 .ic').count(), 1)
        self.assertEqual(page.inner_text('.mk-note'), 'Parfait pour les ciels')
        self.assertEqual(page.locator('.mk-stock output').inner_text(), '1')
        rest = ('[data-act="fav"]', '[data-act="color"]', '.sup-card', '.notebox', '[data-act="rmnum"]')
        for selector in rest:
            self.assertFalse(page.is_visible(selector), selector)
        page.click('[data-act="mkmore"]')
        for selector in rest:
            self.assertTrue(page.is_visible(selector), selector)
        page.click('[data-act="mnav"][data-d="1"]')
        page.wait_for_selector('.mk-top:has-text("603")')
        self.assertTrue(page.is_visible('.notebox'))
        page.click('[data-act="mkmore"]')
        self.assertFalse(page.is_visible('.notebox'))
        page.click('.mk-back [data-act="close"]')
        page.wait_for_selector('.mk-top', state='detached')

    def test_to_buy_is_a_button_that_stays_pressed(self):
        """« À acheter » puts the marker on the list, a second touch takes it off."""
        page = self.open_set()
        page.click('.dotb[data-num="602"]')
        page.click('[data-act="buy"]')
        page.wait_for_selector('[data-act="buy"][aria-pressed="true"]')
        self.assertEqual(page.inner_text('.bbar [data-r="cartn"]'), '2')
        page.click('[data-act="buy"]')
        page.wait_for_selector('[data-act="buy"][aria-pressed="false"]')

    def test_a_marker_out_of_stock_shows_its_replacements_at_once(self):
        """What can replace it is not folded under « Plus »."""
        page = self.open_set()
        page.click('.dotb[data-num="601"]')
        self.assertTrue(page.is_visible('.near.rep'))
        self.assertTrue(page.is_visible('[data-act="unout"]'))

    def test_a_colour_keeps_its_family_and_a_second_touch_shows_them_all(self):
        """The line says the colour and how many; the row stays where it was; « Toutes les couleurs » brings the 360 back."""
        page = self.open_set()
        self.assertEqual(page.locator('.sheet .grid .dotb').count(), 360)
        page.click('.famb[aria-label^="Violet"]')
        moved = page.eval_on_selector('.fams', 'e => e.scrollLeft')
        kept = page.locator('.sheet .grid .dotb').count()
        self.assertLess(kept, 100)
        self.assertEqual(page.inner_text('.fams-h span'), 'Violet · %d feutres' % kept)
        self.assertGreater(moved, 0)
        page.click('.famb[aria-pressed="true"]')
        self.assertEqual(page.locator('.sheet .grid .dotb').count(), 360)
        page.click('.famb[aria-label^="Rouge"]')
        page.click('.fams-h [data-act="fam"]')
        self.assertEqual(page.locator('.famb[aria-pressed="true"]').count(), 0)
