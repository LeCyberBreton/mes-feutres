# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a set leaves the collection only after two deliberate steps, and comes back from the list of deleted sets."""
import helpers


class DeleteSet(helpers.AppCase):
    """The ⋯ menu of a product, the confirmation sheet and the list « Coffrets supprimés »."""

    def ask(self, page, pid='languo-gel', sid='lgel-72'):
        """Opens the product, selects the set and reaches the confirmation sheet from the ⋯ menu."""
        if not page.locator('[data-act="pmenu"]').count():
            page.click('.pcard[data-pid="%s"]' % pid)
        page.click('.setc[data-sid="%s"]' % sid)
        page.click('[data-act="pmenu"]')
        page.click('.mi.dg:has-text("Supprimer ce coffret")')
        page.wait_for_selector('[data-act="delgo"]')

    def test_the_red_button_stays_off_until_the_box_is_ticked(self):
        """Touching « Supprimer » is not enough: the sheet names the set and what goes with it, and asks for a tick."""
        page = self.open_page(nb=helpers.notebook(s={'lgel-72:SG-01': [2, 0, 0], 'lgel-72:SG-02': [0, 1, 0]}, m={'lgel-72:SG-03': {'f': 1}}))
        self.ask(page)
        sheet = page.inner_text('#layers > .scrim:last-child')
        self.assertIn('Supprimer ce coffret ?', sheet)
        self.assertIn('72 couleurs', sheet)
        self.assertIn('1 épuisé', sheet)
        self.assertIn('Coffrets supprimés', sheet)
        self.assertTrue(page.is_disabled('[data-act="delgo"]'))
        page.click('[data-act="delgo"]', force=True)
        self.assertEqual(page.locator('.setc').count(), 2, 'nothing was deleted')
        page.check('[data-in="delok"]')
        self.assertFalse(page.is_disabled('[data-act="delgo"]'))
        page.uncheck('[data-in="delok"]')
        self.assertTrue(page.is_disabled('[data-act="delgo"]'))

    def test_a_catalogue_set_can_be_deleted_undone_and_put_back(self):
        """The set goes, the product stays (it has another set); « Annuler » brings it back; so does the menu."""
        page = self.open_page()
        self.ask(page)
        page.check('[data-in="delok"]')
        page.click('[data-act="delgo"]')
        page.wait_for_selector('[data-act="delgo"]', state='detached')
        self.assertEqual(page.locator('.setc').count(), 1)
        self.assertIn('Coffret supprimé', page.inner_text('.toast'))
        page.click('.toast button')
        self.assertEqual(page.locator('.setc').count(), 2)
        self.ask(page)
        page.check('[data-in="delok"]')
        page.click('[data-act="delgo"]')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.click('[data-act="hmenu"]')
        self.assertIn('1 coffret', page.inner_text('.mi:has-text("Coffrets supprimés")'))
        page.click('.mi:has-text("Coffrets supprimés")')
        self.assertIn('72 couleurs', page.inner_text('.li'))
        page.click('[data-act="gorest"]')
        page.wait_for_selector('.empty')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.click('.pcard[data-pid="languo-gel"]')
        self.assertEqual(page.locator('.setc').count(), 2)

    def test_the_last_set_takes_its_product_away_and_putting_it_back_brings_it_home(self):
        """Chen Rui has one set: deleting it removes the card from the home screen; the list brings both back."""
        page = self.open_page()
        self.ask(page, 'chenrui-alcool', 'cr-80')
        self.assertIn('dernier coffret', page.inner_text('#layers > .scrim:last-child'))
        page.check('[data-in="delok"]')
        page.click('[data-act="delgo"]')
        page.wait_for_selector('.pcard[data-pid="chenrui-alcool"]', state='detached')
        page.click('[data-act="hmenu"]')
        page.click('.mi:has-text("Coffrets supprimés")')
        page.click('[data-act="gorest"]')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.wait_for_selector('.pcard[data-pid="chenrui-alcool"]')

    def test_a_deleted_set_is_no_longer_proposed_in_a_project(self):
        """The colours of a deleted alcohol set are not offered any more; the card of ranges has gone with it."""
        project = {'n': 'Un coloriage', 'st': 0, 'at': 1, 'p': [['E8352B', '', 100, 100], ['2E9E4F', '', 300, 100]]}
        page = self.open_page(nb=helpers.notebook(j={'old': project}, e={'cr-80': {'z': 1}, 'lgel-144': {'z': 1}, 'lgel-72': {'z': 1}, 'lg-238': {'z': 1}}, p={'chenrui-alcool': {'z': 1}, 'languo-gel': {'z': 1}, 'languo-gel-06': {'z': 1}, 'guangna-gel-hg': {'z': 1}}))
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr')
        self.assertEqual(page.locator('.pj-gam').count(), 0)
        self.assertNotIn('Chen Rui', page.inner_text('[data-r="prows"]'))


if __name__ == '__main__':
    import unittest
    unittest.main()
