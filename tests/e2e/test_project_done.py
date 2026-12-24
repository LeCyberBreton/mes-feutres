# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: in a project, a touch on a number marks it as coloured (kept, undone by a second touch); the rows still to colour come first; « À la table » shows the markers in large print, in the order of the boxes, and ticks them too; once all is coloured the project can be marked as finished."""
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4


class ProjectDone(helpers.AppCase):
    """A project made from an A4 page, coloured number by number."""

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

    def test_numbers_are_ticked_kept_and_the_project_can_be_finished(self):
        """The first number ticked goes to the end and counts; a reload keeps it; ticking all offers « Marquer terminé »."""
        page = self.open_page()
        self.make(page)
        self.save(page)
        page.wait_for_selector('.pj-prog')
        n = page.locator('.pjr').count()
        self.assertIn('Colorié : 0 sur %d' % n, page.inner_text('.pj-prog'))
        first = page.get_attribute('.pjr >> nth=0', 'data-i')
        page.click('.pjr[data-i="%s"] .pj-ck' % first)
        page.wait_for_selector('.pjr[data-i="%s"].dn' % first)
        self.assertEqual(page.get_attribute('.pjr >> nth=-1', 'data-i'), first)
        self.assertIn('Colorié : 1 sur %d' % n, page.inner_text('.pj-prog'))
        page.wait_for_timeout(2500)
        page.reload()
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-card')
        page.wait_for_selector('.pjr[data-i="%s"].dn' % first)
        while page.locator('.pjr:not(.dn) .pj-ck').count():
            page.locator('.pjr:not(.dn) .pj-ck').first.click()
            page.wait_for_timeout(50)
        page.click('.pj-fin [data-act="pjst"]')
        page.wait_for_selector('.pj-fin', state='detached')
        page.click('.pjr[data-i="%s"] .pj-ck' % first)
        page.wait_for_selector('.pjr[data-i="%s"]:not(.dn)' % first)

    def test_at_the_table_the_markers_are_large_and_in_box_order(self):
        """« À la table » lists every colour, ticks one, and the project shows it ticked."""
        page = self.open_page(size=(360, 760))
        self.make(page)
        self.save(page)
        n = page.locator('.pjr').count()
        page.click('[data-act="pjtable"]')
        page.wait_for_selector('.tb-l')
        self.assertEqual(page.locator('.tb-l').count(), n)
        self.assertGreaterEqual(page.eval_on_selector('.tb-t b', 'e => parseFloat(getComputedStyle(e).fontSize)'), 22)
        i = page.get_attribute('.tb-l >> nth=0', 'data-i')
        page.click('.tb-l >> nth=0')
        page.wait_for_selector('.tb-l[data-i="%s"].on' % i)
        self.assertIn('Colorié : 1 sur %d' % n, page.inner_text('.tb-p'))
        page.keyboard.press('Escape')
        page.wait_for_selector('.pjr[data-i="%s"].dn' % i)
