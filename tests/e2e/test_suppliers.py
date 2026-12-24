# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the suppliers are a list the person edits, apart from the brands; each marker has a price and a link at each one, the cheapest is marked, and a whole set can share a price."""
import helpers


class Suppliers(helpers.AppCase):
    """The list of suppliers, then the card « Où l'acheter » of a marker."""

    def add_supplier(self, page, name, site=''):
        """Adds a supplier from the sheet of suppliers."""
        page.click('[data-act="supadd"]')
        page.fill('input[data-f="sname"]', name)
        if site:
            page.fill('input[data-f="ssite"]', site)
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('input[data-f="sname"]', state='detached')

    def open_list(self, page):
        """Menu, then Fournisseurs."""
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mrow:has-text("Fournisseurs"), button:has-text("Fournisseurs")')
        page.wait_for_selector('[data-act="supadd"]')

    def test_suppliers_are_added_edited_and_deleted_apart_from_the_brands(self):
        """Two suppliers, sorted; a bad site is refused; a rename is kept; « Annuler » puts a deleted one back."""
        page = self.open_page()
        self.open_list(page)
        self.add_supplier(page, 'Marché en ligne', 'https://marche.example')
        self.add_supplier(page, 'Boutique Créa')
        names = page.locator('.cardbox .rowx .lbl').all_inner_texts()
        self.assertTrue(names[0].startswith('Boutique Créa') and names[1].startswith('Marché en ligne'))
        page.click('[data-act="supadd"]')
        page.fill('input[data-f="sname"]', 'Autre')
        page.fill('input[data-f="ssite"]', 'javascript:alert(1)')
        page.click('[data-act="fsubmit"]')
        self.assertIn('http', page.inner_text('[data-r="ferr"]'))
        page.keyboard.press('Escape')
        page.click('.cardbox .rowx >> nth=0')
        page.fill('input[data-f="sname"]', 'Boutique Déco')
        page.click('[data-act="fsubmit"]')
        self.assertIn('Boutique Déco', page.inner_text('.cardbox'))
        page.click('.cardbox .rowx >> nth=0')
        page.click('[data-act="supdel"]')
        self.assertEqual(page.locator('.cardbox .rowx').count(), 1)
        page.click('#toast .tundo')
        self.assertEqual(page.locator('.cardbox .rowx').count(), 2)

    def test_a_marker_has_a_price_and_a_link_at_each_supplier_and_the_cheapest_is_marked(self):
        """Prices are saved when the field is left, survive a reload, mark the best price and open links only when they are http."""
        nb = helpers.notebook(u={'a': {'n': 'Boutique Créa'}, 'b': {'n': 'Marché en ligne'}})
        page = self.open_page(nb=nb)
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="600"]')
        page.click('[data-act="mkmore"]')
        page.wait_for_selector('.sup-card .sup')
        page.fill('input[data-in="supprice"][data-s="a"]', '1,90')
        page.fill('input[data-in="suplink"][data-s="a"]', 'https://boutique.example/600')
        page.keyboard.press('Tab')
        page.fill('input[data-in="supprice"][data-s="b"]', '1,45')
        page.keyboard.press('Tab')
        page.wait_for_selector('.sup-card .best')
        self.assertIn('Marché', page.inner_text('.sup:has(.best) .n'))
        self.assertEqual(page.get_attribute('.sup:has-text("Boutique Créa") a.go', 'href'), 'https://boutique.example/600')
        page.fill('input[data-in="suplink"][data-s="b"]', 'javascript:alert(1)')
        page.keyboard.press('Tab')
        self.assertEqual(page.locator('.sup:has-text("Marché") a.go').count(), 0)
        page.wait_for_timeout(2500)
        page.reload()
        page.wait_for_selector('.bbar')
        page.click('.bbar [data-k="col"]')
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="600"]')
        page.click('[data-act="mkmore"]')
        self.assertEqual(page.input_value('input[data-in="supprice"][data-s="a"]'), '1,90')

    def test_one_price_can_be_given_to_a_whole_set_and_a_marker_keeps_its_own(self):
        """« Même prix pour tout le coffret » fills the other markers of the set; the one with its own price keeps it."""
        nb = helpers.notebook(u={'a': {'n': 'Boutique Créa'}}, k={'f': {'gn-360:600': {'a': [2.5, '']}}})
        page = self.open_page(nb=nb)
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="601"]')
        page.click('[data-act="mkmore"]')
        page.click('[data-act="supset"]')
        page.fill('input[data-f="sprice"]', '1,5')
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('input[data-f="sprice"]', state='detached')
        self.assertEqual(page.input_value('input[data-in="supprice"][data-s="a"]'), '1,50')
        self.assertEqual(page.get_attribute('input[data-in="supprice"][data-s="a"]', 'class').count('inh'), 1)
        self.assertTrue(page.is_visible('.sup-hint'))
        page.click('[data-act="mnav"][data-d="-1"]')
        page.wait_for_function("document.querySelector('input[data-in=supprice]').value === '2,50'")

    def test_the_prices_of_the_shopping_list_become_a_first_supplier(self):
        """Opening the suppliers brings the price and link of a set from the shopping list into « Ma boutique »."""
        nb = helpers.notebook(k={'g': {'gn-360': {'pr': 1.2, 'ln': 'https://shop.example'}}})
        page = self.open_page(nb=nb)
        self.open_list(page)
        self.assertIn('Ma boutique', page.inner_text('.cardbox'))
