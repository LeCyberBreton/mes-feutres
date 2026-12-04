# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a « Page A4 à colorier » that is not yet a project is never closed without asking."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4

CROSS = '.sheet [data-act="close"]'


class PageA4Leave(helpers.AppCase):
    """The question put on closing the result, and its three answers."""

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

    def test_every_way_of_closing_asks_and_going_back_keeps_the_page(self):
        """Cross, Escape, dimmed background and back button put the question; « Revenir » keeps the page."""
        page = self.open_page()
        self.make(page)
        ways = (lambda: page.click(CROSS), lambda: page.keyboard.press('Escape'),
                lambda: page.mouse.click(5, 5), lambda: page.evaluate('history.back()'))
        for way in ways:
            way()
            page.wait_for_selector('[data-act="pakeep"]')
            page.click('.btn[data-act="close"]')
            page.wait_for_selector('[data-act="pakeep"]', state='detached')
            page.wait_for_timeout(400)
            self.assertEqual(page.locator('.sheet').count(), 1)
            self.assertEqual(page.locator('.pa-pg').count(), 1)

    def test_save_and_close_makes_the_project(self):
        """« Enregistrer le projet et fermer » closes both sheets and adds the project."""
        page = self.open_page()
        self.make(page)
        page.click(CROSS)
        page.click('[data-act="pakeep"]')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(page.locator('.pj-card').count(), 1)
        self.assertTrue(page.eval_on_selector('.pj-card img', 'e => e.src.startsWith("data:image/jpeg")'))

    def test_close_without_saving_makes_nothing(self):
        """« Fermer sans enregistrer » closes both sheets and adds no project."""
        page = self.open_page()
        self.make(page)
        page.click(CROSS)
        page.click('[data-act="padrop"]')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(page.locator('.pj-card').count(), 0)

    def test_a_saved_page_closes_at_once_and_the_button_is_on_top(self):
        """« Créer un projet » comes before the picture; once used, the cross closes without a question."""
        page = self.open_page()
        self.make(page)
        self.assertLess(page.locator('[data-act="paproj"]').bounding_box()['y'], page.locator('.pa-pg').bounding_box()['y'])
        page.click('[data-act="paproj"]')
        page.click(CROSS)
        page.wait_for_selector('.sheet', state='detached')
