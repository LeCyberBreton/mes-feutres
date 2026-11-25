# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: besides the discovery, the guided tour has one tour on each theme (A4 page, ranges of a project, suppliers), chosen from the menu, which never changes the data."""
import helpers

PROJECT = {'n': 'Un coloriage', 'st': 0, 'at': 1, 'p': [['E8352B', '', 100, 100], ['2E9E4F', '', 300, 100]]}


class TourThemes(helpers.AppCase):
    """The choice of tours and the tours by theme."""

    def start(self, page, name):
        """Menu, Visites guidées, then the tour called `name`."""
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mi:has-text("Visites guidées")')
        page.click('.mi:has-text("%s")' % name)
        page.wait_for_selector('#tour:not(.wait)')

    def run_tour(self, page):
        """Goes through every step with « Suivant »; returns the titles seen, and ends when the tour closes."""
        titles = []
        for _ in range(20):
            page.wait_for_selector('#tour:not(.wait) #tour-t')
            title = page.inner_text('#tour-t')
            if title in titles:
                break
            titles.append(title)
            page.click('[data-t="next"]')
            page.wait_for_timeout(450)
            if page.locator('#tour').count() == 0:
                break
        return titles

    def test_the_menu_offers_the_discovery_and_the_tours_by_theme(self):
        """Four tours are listed, with a line that says what each one is about."""
        page = self.open_page()
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mi:has-text("Visites guidées")')
        names = page.locator('.mi b, .mi .t').all_inner_texts()
        text = page.inner_text('.menu, .sheet')
        for name in ('Découverte de l’appli', 'Page A4 à colorier', 'Gammes, tailles et pailleté', 'Fournisseurs et prix'):
            self.assertIn(name, text)
        self.assertTrue(names or text)

    def test_the_a4_tour_goes_through_the_sheet_and_the_size_mode(self):
        """It opens the sheet, shows the ranges, the choice by size and the threshold, and ends with the solution; nothing is saved."""
        page = self.open_page()
        self.start(page, 'Page A4 à colorier')
        titles = self.run_tour(page)
        for t in ('Une photo, une page à colorier', 'Le niveau de détail', 'Plusieurs gammes sur une page', 'Par couleur ou par taille', 'Le seuil de taille', 'Le résultat et la solution'):
            self.assertIn(t, titles)
        page.wait_for_selector('#tour', state='detached')
        page.wait_for_selector('.sheet', state='detached')
        self.assertEqual(page.evaluate("JSON.parse(localStorage.getItem('feutres-v1')).j"), {})

    def test_the_ranges_tour_opens_a_project_and_the_form_of_a_set(self):
        """With a project: the card of ranges, the choice by size, and the type of a set."""
        page = self.open_page(nb=helpers.notebook(j={'old': PROJECT}))
        self.start(page, 'Gammes, tailles et pailleté')
        titles = self.run_tour(page)
        for t in ('Gammes à combiner', 'Pailleté en touches', 'Par couleur ou par taille', 'Le type d’un coffret'):
            self.assertIn(t, titles)

    def test_the_ranges_tour_says_what_to_do_without_a_project(self):
        """No project: the first step says to scan a palette, the steps whose controls are missing are passed."""
        page = self.open_page()
        self.start(page, 'Gammes, tailles et pailleté')
        self.assertIn('Tu n’as pas encore de projet', page.inner_text('#tour-d'))
        titles = self.run_tour(page)
        self.assertNotIn('Petite ou grande zone', titles)

    def test_the_suppliers_tour_shows_the_card_of_a_marker_and_the_list(self):
        """The card « Où l'acheter », the price for a whole set, the list of suppliers, and the menu."""
        page = self.open_page(nb=helpers.notebook(u={'a': {'n': 'Boutique Créa'}}, s={'gn-360:600': [0, 1, 0]}))
        self.start(page, 'Fournisseurs et prix')
        titles = self.run_tour(page)
        for t in ('Où acheter un feutre', 'Un prix pour tout le coffret', 'Tes fournisseurs', 'Où acheter la liste', 'Les frais de port', 'Retrouve-les dans le menu'):
            self.assertIn(t, titles)

    def test_the_english_tours_speak_english(self):
        """The choice and the first step are translated."""
        page = self.open_page(locale='en-US')
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mi:has-text("Guided tours")')
        page.click('.mi:has-text("Suppliers and prices")')
        page.wait_for_selector('#tour:not(.wait)')
        self.assertEqual(page.inner_text('#tour-t'), 'Where to buy a marker')
