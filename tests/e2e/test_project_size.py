# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a project made from a photo can choose its markers by size of area, from a photo of the whole coloring, with a threshold and a size you can correct."""
import shutil
import tempfile

import fixtures
import helpers


class ProjectSize(helpers.AppCase):
    """The mode « Par taille » of a classic project."""

    @classmethod
    def setUpClass(cls):
        """Draws the picture of the palette."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-pics-')
        cls.digital = fixtures.digital_page(cls.dir + '/digital.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the picture."""
        super().tearDownClass()
        shutil.rmtree(cls.dir, True)

    def project(self):
        """A project with acrylic and gel combined, in the mode « Par taille »."""
        page = self.open_page(nb=helpers.notebook(p={'guangna-gel-hg': {'z': 1}}))
        self.scan(page, self.digital)
        page.click('.pj-gam .sw[aria-label="Gel"]')
        page.click('[data-act="pjrp"][data-v="size"]')
        return page

    def test_the_card_offers_the_ranges_and_waits_for_a_photo(self):
        """Without a photo of the whole coloring no row has a size; the card says what to add."""
        page = self.project()
        self.assertIn('Gel', page.inner_text('.pj-gam .rowx:has-text("Petites zones")'))
        self.assertIn('Photo du coloriage en entier', page.inner_text('.pj-gam:has-text("Petites zones")'))
        self.assertEqual(page.locator('.pjr .zc').count(), 0)

    def test_a_photo_of_the_whole_coloring_gives_the_size_and_the_threshold_moves_it(self):
        """The big circles are large areas; a threshold above their size makes them small; a tap on a size changes one row."""
        page = self.project()
        page.set_input_files('input[data-in="pjfull"]', self.digital)
        page.wait_for_selector('.pjr .zc')
        sizes = page.locator('.pjr .zc').all_inner_texts()
        self.assertEqual(set(sizes), {'grande'})
        page.eval_on_selector('input[data-in="pjth"]', "e => { e.max = 1000000; e.value = 1000000; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }")
        page.wait_for_function("[...document.querySelectorAll('.pjr .zc')].every(e => e.textContent === 'petite')")
        self.assertTrue(all('Languo' in t for t in page.locator('.pjr .pj-tx b').all_inner_texts()))
        page.click('.pjr .zc >> nth=0')
        page.wait_for_function("document.querySelector('.pjr .zc').textContent === 'grande'")
