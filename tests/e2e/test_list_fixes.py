# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a price typed with its currency is kept, a text that is not a price is reported, the price of a whole set can be read
and taken away, and the × of the shopping list takes any marker off it, an épuisé one included."""
import helpers

SUP = {'a': {'n': 'Boutique Créa'}, 'b': {'n': 'Marché en ligne'}}


class ListFixes(helpers.AppCase):
    """The card « Où l'acheter », the form « Même prix pour tout le coffret », the supplier form and the shopping list."""

    def open_marker(self, page, num):
        """Opens a marker of the set of 360."""
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="%s"]' % num)
        page.click('[data-act="mkmore"]')
        page.wait_for_selector('.sup-card .sup')

    def stored(self, page):
        """The notebook as saved on the device, once the pending changes are written."""
        page.wait_for_timeout(700)
        return page.evaluate("JSON.parse(localStorage.getItem('feutres-v1'))")

    def test_a_price_typed_with_its_currency_is_kept_and_a_wrong_one_is_reported(self):
        """« 1,50 € » is saved as 1.5; « abc » shows a message and stays in the field so it can be corrected."""
        page = self.open_page(nb=helpers.notebook(u=SUP))
        self.open_marker(page, '600')
        page.fill('input[data-in="supprice"][data-s="a"]', '1,50 €')
        page.keyboard.press('Tab')
        self.assertEqual(self.stored(page)['k']['f']['gn-360:600']['a'][0], 1.5)
        page.fill('input[data-in="supprice"][data-s="b"]', 'abc')
        page.keyboard.press('Tab')
        page.wait_for_selector('#toast.on')
        self.assertIn('Prix non reconnu', page.inner_text('#toast'))
        self.assertEqual(page.input_value('input[data-in="supprice"][data-s="b"]'), 'abc')

    def test_the_shipping_cost_is_read_with_its_currency(self):
        """« 4,90 € » becomes 4.9; « quatre » is refused with a message."""
        page = self.open_page(nb=helpers.notebook(u=SUP))
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mrow:has-text("Fournisseurs"), button:has-text("Fournisseurs")')
        page.click('.cardbox .rowx:has-text("Boutique Créa")')
        page.fill('input[data-f="sship"]', 'quatre')
        page.click('[data-act="fsubmit"]')
        self.assertIn('Frais de port non reconnus', page.inner_text('[data-r="ferr"]'))
        page.fill('input[data-f="sship"]', '4,90 €')
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('input[data-f="sship"]', state='detached')
        self.assertEqual(self.stored(page)['u']['a']['sp'], 4.9)

    def test_the_price_of_a_whole_set_is_shown_per_supplier_and_can_be_taken_away(self):
        """The form opens on the supplier that gives the set a price, follows the supplier chosen, and emptied it removes the price."""
        nb = helpers.notebook(u=SUP, k={'h': {'gn-360': {'b': [1.2, 'https://marche.example']}}})
        page = self.open_page(nb=nb)
        self.open_marker(page, '601')
        page.click('[data-act="supset"]')
        self.assertEqual(page.input_value('select[data-f="ssup"]'), 'b')
        self.assertEqual(page.input_value('input[data-f="sprice"]'), '1,20')
        self.assertEqual(page.input_value('input[data-f="slink"]'), 'https://marche.example')
        page.select_option('select[data-f="ssup"]', 'a')
        self.assertEqual(page.input_value('input[data-f="sprice"]'), '')
        page.select_option('select[data-f="ssup"]', 'b')
        page.fill('input[data-f="sprice"]', '')
        page.fill('input[data-f="slink"]', '')
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('input[data-f="sprice"]', state='detached')
        self.assertIn('retiré', page.inner_text('#toast'))
        self.assertEqual(page.input_value('input[data-in="supprice"][data-s="b"]'), '')

    def test_the_cross_takes_an_epuise_marker_off_the_list_and_it_stays_epuise(self):
        """The marker leaves the list and the counter, stays épuisé; « À acheter » puts it back."""
        nb = helpers.notebook(s={'gn-360:605': [0, 1, 1], 'gn-360:606': [0, 1, 0]})
        page = self.open_page(nb=nb)
        page.click('.bbar [data-k="cart"]')
        page.wait_for_selector('[data-act="cunbuy"][data-num="605"]')
        page.click('[data-act="cunbuy"][data-num="605"]')
        page.wait_for_selector('[data-act="cbought"][data-num="605"]', state='detached')
        page.click('[data-act="cunbuy"][data-num="606"]')
        page.wait_for_selector('[data-act="cbought"][data-num="606"]', state='detached')
        self.assertEqual(self.stored(page)['s']['gn-360:605'], [0, 1, 0])
        page.keyboard.press('Escape')
        self.assertIn('2', page.inner_text('.tile:has-text("Épuisés"), button:has-text("Épuisés") >> nth=0'))
        self.assertEqual(page.inner_text('[data-r="cartn"]').strip(), '')
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="606"]')
        page.click('[data-act="buy"]')
        page.keyboard.press('Escape')
        page.keyboard.press('Escape')
        page.wait_for_function("document.querySelector('[data-r=\"cartn\"]').textContent.trim() === '1'")
