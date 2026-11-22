# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a project proposes one kind of markers (acrylic, alcohol, gel) and never a mix; the kind of a product can be changed."""
import shutil
import tempfile

import fixtures
import helpers

ACRYLIC = ('GuangNa', 'Flysea')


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

    def kind_on(self, page):
        """The kind the project is on (the button that is on)."""
        return page.inner_text('.pj-fam .seg button.on')

    def choose(self, page, label):
        """Touches a kind in the switch."""
        page.click('.pj-fam .seg button:has-text("%s")' % label)

    def test_a_project_proposes_one_kind_at_a_time_and_the_switch_changes_it(self):
        """Acrylic first (you own the most of it), then alcohol and gel: every row of a kind comes from that kind; « Annuler » goes back."""
        page = self.open_page()
        self.scan(page, self.digital)
        self.assertEqual(page.locator('.pj-fam .seg button').all_inner_texts(), ['Acryliques', 'Alcool', 'Gel'])
        self.assertEqual((self.kind_on(page), len(self.brands(page))), ('Acryliques', 12))
        self.assertTrue(all(b in ACRYLIC for b in self.brands(page)))
        for label, brand in (('Alcool', 'Chen Rui'), ('Gel', 'Languo')):
            self.choose(page, label)
            self.assertEqual(set(self.brands(page)), {brand})
        page.click('#toast .tundo')
        self.assertEqual((self.kind_on(page), set(self.brands(page))), ('Alcool', {'Chen Rui'}))

    def test_the_kind_stays_with_the_project_and_starts_the_next_one(self):
        """After a reload the project is still on its kind; the next project starts on it."""
        page = self.open_page()
        self.scan(page, self.digital)
        self.choose(page, 'Alcool')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.wait_for_timeout(400)                          # closing the last sheet goes back in the history: let it end before reloading
        page.reload()
        page.wait_for_selector('.bbar')
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        self.assertEqual(self.kind_on(page), 'Alcool')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        self.scan(page, self.digital)
        self.assertEqual((self.kind_on(page), set(self.brands(page))), ('Alcool', {'Chen Rui'}))

    def test_a_project_saved_before_the_kinds_opens_on_the_kind_you_own_the_most_of(self):
        """No kind in the project: the proposals are acrylic, and the switch is there."""
        project = {'n': 'Ancien projet', 'st': 0, 'at': 1, 'p': [['E8352B', '', 100, 100], ['2E9E4F', '', 300, 100]]}
        page = self.open_page(nb=helpers.notebook(j={'old': project}))
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        self.assertEqual((self.kind_on(page), set(self.brands(page)) <= set(ACRYLIC)), ('Acryliques', True))


if __name__ == '__main__':
    import unittest
    unittest.main()
