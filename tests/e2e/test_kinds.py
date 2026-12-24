# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a project proposes the ranges (acrylic, alcohol, gel) you tick, one at least, glitter apart; the kind of a product can be changed."""
import shutil
import tempfile

import fixtures
import helpers

ACRYLIC = ('GuangNa', 'Flysea')
# The GuangNa High Gloss gel pens are put away: with them gel holds the most markers and a project would start on gel, not on acrylic.


class Kinds(helpers.AppCase):
    """The switch of a project, then the kind of a product."""

    @classmethod
    def setUpClass(cls):
        """Draws the screenshot of a palette."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.digital = fixtures.digital_page(cls.dir + '/digital.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the picture."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    def brands(self, page):
        """The brand of the marker proposed for each colour of the project."""
        return [t.rsplit(' ', 1)[0] for t in page.locator('.pjr .pj-tx b').all_inner_texts()]

    def gammes(self, page):
        """The ranges the project combines (the switches that are on, in the order of the card)."""
        return page.eval_on_selector_all('.pj-gam .sw[data-act="pjgam"]', "els => els.filter(e => e.getAttribute('aria-checked') === 'true').map(e => e.getAttribute('aria-label'))")

    def toggle(self, page, label):
        """Switches a range."""
        page.click('.pj-gam .sw[aria-label="%s"]' % label)

    def test_a_project_starts_on_one_range_and_the_ranges_can_be_combined(self):
        """Acrylic first (you own the most of it); alcohol joins it, then acrylic leaves; the last range cannot be switched off; « Annuler » goes back."""
        page = self.open_page(nb=helpers.notebook(p={'guangna-gel-hg': {'z': 1}}))
        self.scan(page, self.digital)
        self.assertEqual(page.eval_on_selector_all('.pj-gam .sw[data-act="pjgam"]', 'els => els.map(e => e.getAttribute("aria-label"))'), ['Acryliques', 'Alcool', 'Gel'])
        self.assertEqual((self.gammes(page), len(self.brands(page))), (['Acryliques'], 12))
        self.assertTrue(all(b in ACRYLIC for b in self.brands(page)))
        self.toggle(page, 'Alcool')
        self.assertEqual(self.gammes(page), ['Acryliques', 'Alcool'])
        self.assertTrue(set(self.brands(page)) <= set(ACRYLIC) | {'Chen Rui'})
        self.toggle(page, 'Acryliques')
        self.assertEqual((self.gammes(page), set(self.brands(page))), (['Alcool'], {'Chen Rui'}))
        page.click('#toast .tundo')
        self.assertEqual(self.gammes(page), ['Acryliques', 'Alcool'])
        self.toggle(page, 'Acryliques')
        self.toggle(page, 'Alcool')
        self.assertEqual(self.gammes(page), ['Alcool'])
        self.assertIn('au moins une gamme', page.inner_text('#toast'))

    def test_the_ranges_stay_with_the_project_and_start_the_next_one(self):
        """After a reload the project keeps its ranges; the next project starts on them."""
        page = self.open_page(nb=helpers.notebook(p={'guangna-gel-hg': {'z': 1}}))
        self.scan(page, self.digital)
        self.toggle(page, 'Gel')
        self.toggle(page, 'Acryliques')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.wait_for_timeout(400)                          # closing the last sheet goes back in the history: let it end before reloading
        page.reload()
        page.wait_for_selector('.bbar')
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        self.assertEqual(self.gammes(page), ['Gel'])
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        self.scan(page, self.digital)
        self.assertEqual((self.gammes(page), set(self.brands(page))), (['Gel'], {'Languo'}))

    def test_a_project_saved_before_the_ranges_opens_on_the_range_you_own_the_most_of(self):
        """No range in the project: the proposals are acrylic, and the card is there."""
        project = {'n': 'Ancien projet', 'st': 0, 'at': 1, 'p': [['E8352B', '', 100, 100], ['2E9E4F', '', 300, 100]]}
        page = self.open_page(nb=helpers.notebook(j={'old': project}, p={'guangna-gel-hg': {'z': 1}}))
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        self.assertEqual((self.gammes(page), set(self.brands(page)) <= set(ACRYLIC)), (['Acryliques'], True))


if __name__ == '__main__':
    import unittest
    unittest.main()
