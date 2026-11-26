# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the shopping list can be read by supplier (the cheapest for each marker, or one supplier), with shipping, a comparison and a total that is always shown."""
import helpers

OUT = {'gn-360:600': [0, 1, 0], 'gn-360:601': [0, 1, 0], 'fl-164:001': [0, 1, 0]}
SUPPLIERS = {'a': {'n': 'Boutique', 'sp': 4.9, 'fr': 30}, 'b': {'n': 'Marché', 'sp': 2}}
PRICES = {'f': {'gn-360:600': {'a': [1.5, 'https://a.example/600'], 'b': [1.2, '']}, 'gn-360:601': {'a': [1.5, '']}, 'fl-164:001': {'b': [3, '']}}}


class CartSuppliers(helpers.AppCase):
    """The sheet « À racheter »."""

    def open_cart(self, page):
        """Opens the shopping list from the bottom bar."""
        page.click('.bbar [data-k="cart"]')
        page.wait_for_selector('.cfoot .ctot')

    def cheapest(self, page):
        """« Le moins cher » (the best total, shipping included), then « Le moins cher de chaque feutre » in the comparison."""
        page.click('.cmode [data-act="cmode"][data-v="opt"]')
        page.click('[data-act="ccmp"]')
        page.click('.ccmp [data-act="cmode"][data-v="best"]')

    def test_the_total_line_is_always_there_and_says_what_to_do_without_a_price(self):
        """With nothing priced the line is dimmed and asks for a price."""
        page = self.open_page(nb=helpers.notebook(s=OUT))
        self.open_cart(page)
        self.assertIn('Ajoute un prix', page.inner_text('.ctot.dim'))
        self.assertEqual(page.locator('[data-act="cmode"]').count(), 0)
        self.assertIn('Comparer des fournisseurs', page.inner_text('.sh-scroll'))

    def test_the_cheapest_supplier_of_each_marker_with_its_shipping(self):
        """Each supplier gets its markers, its price, its shipping and its total; the footer adds them up."""
        page = self.open_page(nb=helpers.notebook(s=OUT, u=SUPPLIERS, k=dict(PRICES, q={'gn-360:600': 2})))
        self.open_cart(page)
        self.cheapest(page)
        page.wait_for_selector('.gsup')
        totals = page.locator('.gsup b').all_inner_texts()
        self.assertEqual(len(totals), 2)
        self.assertIn('13,8', page.inner_text('.ctot b'))
        self.assertIn('port', page.inner_text('.ctot small'))
        self.assertEqual(page.locator('.li a.go').count(), 0)

    def test_one_supplier_for_everything_chosen_from_the_comparison(self):
        """The comparison opens with « Un seul fournisseur »; choosing a supplier closes it, reads the list at its prices and lists what it does not sell."""
        page = self.open_page(nb=helpers.notebook(s=OUT, u=SUPPLIERS, k=dict(PRICES, q={'gn-360:600': 2})))
        self.open_cart(page)
        page.click('[data-act="cmode"][data-v="one"]')
        page.wait_for_selector('.ccmp [data-act="cone"]')
        self.assertEqual(page.locator('.ccmp [data-act="cone"]').count(), 2)
        page.click('.ccmp [data-act="cone"]:has-text("Marché")')
        page.wait_for_selector('.ccmp [data-act="ccmp"] small:has-text("Marché")')
        self.assertEqual(page.locator('.ccmp [data-act="cone"]').count(), 0)
        self.assertEqual(page.locator('.gsup').count(), 1)
        self.assertIn('Sans prix', page.inner_text('.sh-scroll'))
        self.assertIn('7,4', page.inner_text('.ctot b'))
        page.click('[data-act="ccmp"]')
        page.click('.ccmp [data-act="cone"]:has-text("Boutique")')
        page.wait_for_selector('.li a.go')
        self.assertEqual(page.get_attribute('.li a.go', 'href'), 'https://a.example/600')
        page.click('[data-act="cmode"][data-v="set"]')
        page.wait_for_selector('.ctot.dim')

    def test_the_best_total_and_a_supplier_chosen_for_one_marker(self):
        """« Meilleur total » is a row of the comparison; the swap button of a line moves that marker to another supplier, « Automatique » puts it back."""
        page = self.open_page(nb=helpers.notebook(s=OUT, u=SUPPLIERS, k=dict(PRICES, q={'gn-360:600': 2})))
        self.open_cart(page)
        page.click('.cmode [data-act="cmode"][data-v="opt"]')
        page.wait_for_selector('.ccmp [data-act="ccmp"] small:has-text("Meilleur total")')
        self.cheapest(page)
        page.wait_for_selector('.li [data-act="cmove"]')
        before = page.inner_text('.ctot b')
        page.click('.li:has-text("600") [data-act="cmove"]')
        page.click('.mi:has-text("Boutique")')
        page.wait_for_function("(b) => document.querySelector('.ctot b').textContent !== b", arg=before)
        self.assertEqual(page.locator('.glabel:has-text("Boutique") ~ .li:has-text("600")').count() >= 1, True)
        page.click('.li:has-text("600") [data-act="cmove"]')
        page.click('.mi:has-text("Choix automatique")')
        page.wait_for_function("(b) => document.querySelector('.ctot b').textContent === b", arg=before)

    def test_each_supplier_can_be_marked_bought_and_the_total_names_each_one(self):
        """« Tout acheté » of a supplier restocks its markers only; the footer lists the total of each supplier."""
        page = self.open_page(nb=helpers.notebook(s=OUT, u=SUPPLIERS, k=dict(PRICES, q={'gn-360:600': 2})))
        self.open_cart(page)
        self.cheapest(page)
        page.wait_for_selector('.gsup')
        det = page.inner_text('.ctot')
        self.assertIn('Boutique', det)
        self.assertIn('Marché', det)
        page.click('[data-act="cgbought"] >> nth=0')
        page.wait_for_function("document.querySelectorAll('.gsup').length === 1")
