# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the solution of a page (the picture already coloured) is shown only after « are you sure? » and a right sum, from the page and from its project."""
import re
import shutil
import tempfile

import fixtures
import helpers
import test_page_a4


class PageA4Solution(helpers.AppCase):
    """The gate of the solution, then the coloured page."""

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

    @staticmethod
    def answer(page, right):
        """Types the answer of the sum shown (or a wrong one) and checks it."""
        a, b = map(int, re.findall(r'\d+', page.inner_text('.pa-sum b')))
        page.fill('[data-in="pasolin"]', str(a + b + (0 if right else 1)))
        page.click('[data-act="pasolok"]')

    def test_the_solution_needs_both_checks(self):
        """« Non » closes the gate; a wrong sum asks another one; the right sum shows the coloured page with no numbers; the switch hides the outlines and the legend numbers too."""
        page = self.open_page()
        self.make(page)
        page.click('[data-act="pasol"]')
        page.click('.pa-gate + .pad [data-act="close"]')
        page.wait_for_selector('.pa-gate', state='detached')
        self.assertEqual(page.locator('.pa-sol').count(), 0)
        page.click('[data-act="pasol"]')
        page.click('[data-act="pasolyes"]')
        self.answer(page, False)
        self.assertIn('Presque', page.inner_text('.pa-gate'))
        self.assertEqual(page.locator('.pa-sol').count(), 0)
        self.answer(page, True)
        page.wait_for_selector('.pa-sol img[src^="blob:"]')
        self.assertGreater(page.eval_on_selector('.pa-sol img', 'e => e.decode().then(() => e.naturalWidth)'), 100)
        svg = page.evaluate("fetch(document.querySelector('.pa-sol img').src).then(r => r.text())")
        self.assertIn('<image ', svg)
        self.assertNotIn('<use ', svg)
        self.assertIn('<g class="mys-ink" fill="none" stroke="#8a7352"', svg)
        with page.expect_download() as dl:
            page.click('[data-act="pasolsave"]')
        self.assertTrue(dl.value.suggested_filename.endswith('-solution.svg'))
        page.click('[data-act="pasolnum"]')
        page.wait_for_selector('[data-act="pasolnum"][aria-checked="true"]')
        nums = page.evaluate("fetch(document.querySelector('.pa-sol img').src).then(r => r.text())")
        self.assertIn('<use ', nums)
        with page.expect_download() as dl:
            page.click('[data-act="pasolsave"]')
        self.assertTrue(dl.value.suggested_filename.endswith('-solution-numeros.svg'))
        page.click('[data-act="pasolbig"]')
        page.click('[data-act="pazoomz"][data-v="4"]')
        page.wait_for_selector('.pa-zbox.z4 .pa-zimg')
        page.keyboard.press('Escape')
        page.wait_for_selector('.pa-zbox', state='detached')
        page.click('[data-act="pasolbare"]')
        page.wait_for_selector('[data-act="pasolnum"][aria-checked="false"]')
        page.wait_for_selector('[data-act="pasolbare"][aria-checked="true"]')
        bare = page.evaluate("fetch(document.querySelector('.pa-sol img').src).then(r => r.text())")
        self.assertIn('<image ', bare)
        self.assertNotIn('mys-ink', bare)
        self.assertNotIn('font-weight="bold"', bare)
        with page.expect_download() as dl:
            page.click('[data-act="pasolsave"]')
        self.assertTrue(dl.value.suggested_filename.endswith('-solution-dessin.svg'))
        with open(dl.value.path(), encoding='utf-8') as fh:
            self.assertEqual(fh.read(), bare)

    def test_the_project_keeps_the_solution(self):
        """The project of the page opens the same gate and shows the solution."""
        page = self.open_page()
        self.make(page)
        page.click('[data-act="paproj"]')
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.click('.pj-card')
        page.click('[data-act="pjsol"]')
        page.click('[data-act="pasolyes"]')
        self.answer(page, True)
        page.wait_for_selector('.pa-sol img[src^="blob:"]')
