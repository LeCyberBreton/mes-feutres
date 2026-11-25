# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a marker is found the way the app names it (« GuangNa 612 »), a link can be typed without https://, the list by
supplier opens on the best total and every line of it can be acted on, the menu is in groups, and an empty set shows no filter."""
import helpers

SUP = {'a': {'n': 'Boutique Créa', 'sp': 4}, 'b': {'n': 'Marché en ligne', 'sp': 1}}
OUT = {'gn-360:600': [0, 1, 0], 'fl-164:001': [0, 1, 0]}
PRICES = {'f': {'gn-360:600': {'a': [1, ''], 'b': [1.5, '']}}}


class Ergonomics(helpers.AppCase):
    """Search, links, the shopping list by supplier, the menu and the product sheet."""

    def test_a_marker_is_found_by_its_brand_and_its_number(self):
        """« GuangNa 612 » finds the 612 of GuangNa only."""
        page = self.open_page()
        page.fill('[data-in="hq"]', 'GuangNa 612')
        page.wait_for_selector('#app .dotb[data-num="612"]')
        self.assertEqual(page.locator('#app .dotb').count(), 1)

    def test_a_supplier_site_and_a_link_can_be_typed_without_https(self):
        """« marche.example » becomes https://marche.example, on the supplier and on a marker."""
        page = self.open_page(nb=helpers.notebook(u=SUP))
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mi:has-text("Fournisseurs")')
        page.click('.cardbox .rowx:has-text("Marché")')
        page.fill('input[data-f="ssite"]', 'marche.example')
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('input[data-f="ssite"]', state='detached')
        page.keyboard.press('Escape')
        page.click('.pcard:has-text("360")')
        page.click('.dotb[data-num="600"]')
        page.fill('input[data-in="suplink"][data-s="a"]', 'boutique.example/600')
        page.keyboard.press('Tab')
        page.wait_for_selector('.sup:has-text("Boutique Créa") a.go')
        self.assertEqual(page.get_attribute('.sup:has-text("Boutique Créa") a.go', 'href'), 'https://boutique.example/600')
        page.wait_for_timeout(700)
        self.assertEqual(page.evaluate("JSON.parse(localStorage.getItem('feutres-v1')).u.b.w"), 'https://marche.example')

    def test_the_list_by_supplier_opens_on_the_best_total_and_every_line_can_be_acted_on(self):
        """« Par fournisseurs » is the best total; a marker without a price has « Ajouter un prix », « Acheté » and the ×."""
        page = self.open_page(nb=helpers.notebook(s=OUT, u=SUP, k=PRICES))
        page.click('.bbar [data-k="cart"]')
        self.assertIn('pas les prix des fournisseurs', page.inner_text('.sh-scroll'))
        page.click('.cmode [data-act="cmode"][data-v="opt"]')
        page.wait_for_selector('.ccmp [data-act="ccmp"] small:has-text("Meilleur total")')
        self.assertEqual(page.locator('.gsup').count(), 1)
        self.assertEqual(page.locator('.li [data-act="cunbuy"]').count(), 2)
        page.click('.li:has-text("Flysea") [data-act="mk"]')
        page.wait_for_selector('.sup-card .sup')
        page.keyboard.press('Escape')
        page.click('.li:has-text("Flysea") [data-act="cunbuy"]')
        page.wait_for_selector('.li:has-text("Flysea")', state='detached')

    def test_the_menu_is_in_groups_and_names_the_theme(self):
        """Four headings; the theme line says which one is on."""
        page = self.open_page()
        page.click('.bbar [data-act="hmenu"]')
        self.assertEqual(page.locator('.mgh').all_inner_texts(), ['TROUVER', 'MA COLLECTION', 'MES DONNÉES', 'RÉGLAGES ET AIDE'])
        self.assertIn('Thème', page.inner_text('.mi:has-text("Clair")'))

    def test_an_empty_set_shows_no_filter_and_no_search(self):
        """The 120 of GuangNa has no numbers yet: no chips, no search field."""
        page = self.open_page()
        page.click('.pcard:has-text("360")')
        page.click('.setc:has-text("120")')
        page.wait_for_selector('[data-act="setsel"].on:has-text("120")')
        self.assertEqual(page.locator('[data-r="chips"] .chip').count(), 0)
        self.assertFalse(page.is_visible('label.search:has([data-in="pq"])'))
        page.click('.setc:has-text("360")')
        page.wait_for_selector('[data-r="chips"] .chip')
