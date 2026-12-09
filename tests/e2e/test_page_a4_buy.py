# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the markers of a page project that are épuisé go on the shopping list from one button at the top of the project."""
import glob
import json
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4


class PageA4Buy(helpers.AppCase):
    """A page made with markers all épuisé, then its project."""

    @classmethod
    def setUpClass(cls):
        """Draws the photo."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.photo = fixtures.photo_page(cls.dir + '/photo.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the photo."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    make = test_page_a4.PageA4.make
    save = test_page_a4.PageA4.save

    @staticmethod
    def all_out():
        """A notebook stock where every marker of the catalogue that has a colour is épuisé."""
        stock = {}
        for path in glob.glob(helpers.ROOT + 'src/data/catalog/*/*.json'):
            with open(path) as fh:
                one = json.load(fh)
            stock.update({'%s:%s' % (one['id'], n): [0, 1, 0] for n in one.get('colors', {})})
        return stock

    def test_markers_out_of_stock_can_go_to_the_shopping_list(self):
        """With every marker épuisé, one button at the top of the project puts the ones the page uses on the list, then it disappears."""
        page = self.open_page(nb=helpers.notebook(s=self.all_out()))
        self.make(page)
        self.save(page)
        self.assertLess(page.locator('[data-act="pjtobuy"]').bounding_box()['y'], page.locator('.pj-in').bounding_box()['y'])
        page.click('[data-act="pjtobuy"]')
        page.wait_for_selector('[data-act="pjtobuy"]', state='detached')
        page.wait_for_timeout(2500)                         # the notebook is saved a moment after a change
        self.assertGreater(page.evaluate("JSON.parse(localStorage.getItem('feutres-v1')).s ? Object.values(JSON.parse(localStorage.getItem('feutres-v1')).s).filter(v => v[2]).length : 0"), 5)
