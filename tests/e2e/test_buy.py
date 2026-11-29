# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: « Quoi acheter » proposes only the sets you do not own; a set goes on the shopping list and comes home with « Acheté »."""
import helpers

FAR = ['EEB2E5', '9D8D9A']          # two colours of the Flysea set, far from every other set of the catalogue
GONE = {'e': {'fl-164': {'z': 1}}, 'p': {'flysea-zx1805': {'z': 1}}}


def project(colours):
    """A project read from a screenshot (exact colours) with the given colours, for the acrylic markers."""
    return {'n': 'Un coloriage', 'st': 0, 'at': 1, 'm': 3, 'g': 'acrylic', 'p': [[h, '', 100 + 200 * i, 100] for i, h in enumerate(colours)]}


class Buy(helpers.AppCase):
    """The card of the project, the sheet « Quoi acheter ? », the shopping list and « Acheté »."""

    def open_sheet(self, colours, **parts):
        """Opens the project and the sheet « Quoi acheter ? »; returns the page."""
        page = self.open_page(nb=helpers.notebook(j={'old': project(colours)}, **parts))
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        page.click('[data-act="pjbuy"]')
        page.wait_for_selector('[data-r="body"] .hint')
        return page

    def test_the_project_card_offers_the_sets_that_cover_the_open_colours(self):
        """Two colours have no marker close enough: the sheet proposes the removed set that has both."""
        page = self.open_sheet(FAR, **GONE)
        sheet = page.inner_text('#layers > .scrim:last-child')
        self.assertIn('2 couleurs à couvrir', sheet)
        self.assertIn('Flysea', sheet)
        self.assertIn('Couvre 2 couleurs sur 2', sheet)
        self.assertEqual(page.locator('.bp-card .nb').count(), 2)
        self.assertEqual(page.locator('.bp-left').count(), 0)

    def test_a_set_goes_on_the_shopping_list_and_comes_home_with_the_button_acheté(self):
        """« Ajouter à la liste de courses », then the group « Coffrets à acheter », then « Acheté » puts it back."""
        page = self.open_sheet(FAR, **GONE)
        page.click('[data-act="bpwish"]')
        self.assertIn('Coffret ajouté à la liste', page.inner_text('.toast'))
        self.assertIn('Sur ma liste de courses', page.inner_text('.bp-card .pj-btns'))
        page.keyboard.press('Escape')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(page.inner_text('.bbar [data-r="cartn"]'), '1')
        page.click('.bbar [data-k="cart"]')
        page.wait_for_selector('[data-act="wbought"]')
        sheet = page.inner_text('#layers > .scrim:last-child')
        self.assertIn('Coffrets à acheter', sheet)
        self.assertIn('Flysea', sheet)
        page.click('[data-act="wbought"]')
        page.wait_for_selector('[data-act="wbought"]', state='detached')
        self.assertIn('Coffret acheté', page.inner_text('.toast'))
        self.assertIn('Rien à racheter', page.inner_text('#layers > .scrim:last-child'))
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.click('[data-act="tab"][data-k="col"]')
        page.wait_for_selector('.pcard[data-pid="flysea-zx1805"]')

    def test_the_shop_link_of_a_set_to_buy_is_kept(self):
        """The link given in the shopping list is shown as a chip with the name of the site."""
        page = self.open_page(nb=helpers.notebook(k={'w': {'fl-164': 1}}, **GONE))
        page.click('.bbar [data-k="cart"]')
        page.click('[data-act="wlink"]')
        page.fill('input[data-f="ln"]', 'https://example.org/boite')
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('a.chipb[href="https://example.org/boite"]')
        self.assertIn('example.org', page.inner_text('a.chipb'))

    def test_without_a_removed_set_the_sheet_explains_how_to_get_proposals(self):
        """A green nothing in the catalogue is close to, and no removed set: the sheet says what to do, not a blank."""
        page = self.open_sheet(['00FF00'])
        sheet = page.inner_text('#layers > .scrim:last-child')
        self.assertIn('Je n’ai aucun coffret à te proposer', sheet)
        self.assertEqual(page.locator('.bp-card').count(), 0)

    def test_the_card_is_not_there_when_every_colour_has_a_marker(self):
        """A colour you own exactly: nothing to buy, no card."""
        page = self.open_page(nb=helpers.notebook(j={'old': project(FAR)}))
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        self.assertEqual(page.locator('[data-act="pjbuy"]').count(), 0)


if __name__ == '__main__':
    import unittest
    unittest.main()
