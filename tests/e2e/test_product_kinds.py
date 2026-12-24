# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the kind of a product (acrylic, alcohol, gel) can be changed, and a new product takes it from its name."""
import helpers

PROJECT = {'n': 'Un coloriage', 'st': 0, 'at': 1, 'p': [['E8352B', '', 100, 100], ['2E9E4F', '', 300, 100]]}


class ProductKinds(helpers.AppCase):
    """The product sheet and the form of a new product."""

    def test_the_kind_of_a_product_is_changed_from_its_sheet(self):
        """Languo gel pens become acrylic: the product says so, and a project then offers two kinds only."""
        page = self.open_page(nb=helpers.notebook(j={'old': PROJECT}, p={'languo-gel-06': {'z': 1}, 'guangna-gel-hg': {'z': 1}}))
        page.click('.pcard[data-pid="languo-gel"]')
        self.assertIn('Gel', page.inner_text('[data-r="psub"]'))
        page.click('[data-act="pmenu"]')
        page.click('.mi:has-text("Modifier le produit")')
        self.assertEqual(page.input_value('select[data-f="kind"]'), 'gel')
        page.select_option('select[data-f="kind"]', 'acrylic')
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('select[data-f="kind"]', state='detached')
        self.assertIn('Acryliques', page.inner_text('[data-r="psub"]'))
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        self.assertEqual(page.eval_on_selector_all('.pj-gam .sw[data-act="pjgam"]', 'els => els.map(e => e.getAttribute("aria-label"))'), ['Acryliques', 'Alcool'])

    def test_a_new_product_takes_its_kind_from_its_name_until_you_choose_one(self):
        """« alcool » in the name selects Alcool; once you pick a kind yourself the name no longer changes it."""
        page = self.open_page()
        page.click('.fab')
        page.fill('input[data-f="pname"]', 'Feutres à alcool')
        self.assertEqual(page.input_value('select[data-f="kind"]'), 'alcohol')
        page.select_option('select[data-f="kind"]', 'gel')
        page.fill('input[data-f="pname"]', 'Marqueurs acryliques')
        self.assertEqual(page.input_value('select[data-f="kind"]'), 'gel')
        page.fill('input[data-f="brand"]', 'Ma marque')
        page.fill('textarea[data-f="name"], input[data-f="name"]', '12 couleurs')
        page.fill('textarea[data-f="nums"]', '1-12')
        page.click('[data-act="fsubmit"]')
        page.wait_for_selector('[data-r="psub"]')
        self.assertIn('Gel', page.inner_text('[data-r="psub"]'))


if __name__ == '__main__':
    import unittest
    unittest.main()
