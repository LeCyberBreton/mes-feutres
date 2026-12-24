# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: in « A4 portrait » or « A4 paysage », the zone keeps the proportions of an A4 sheet; the inside moves it, a corner slides on the diagonal."""
import shutil
import tempfile

from PIL import Image, ImageDraw

import helpers

HANDLES = """[...document.querySelectorAll('.pa-h')].map(h => { const r = h.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })"""
PORTRAIT, LANDSCAPE = 210 / 297, 297 / 210


def ratio(c):
    """Width over height of the zone drawn by the four handles (screen pixels: the frame keeps the shape of the photo)."""
    return (c[1][0] - c[0][0]) / (c[3][1] - c[0][1])


class PageA4WarpLock(helpers.AppCase):
    """The two A4 modes of the straightening, on a landscape photo."""

    @classmethod
    def setUpClass(cls):
        """Draws a landscape photo: stripes of colour on white."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-lock-')
        im = Image.new('RGB', (1600, 1000), (245, 245, 240))
        d = ImageDraw.Draw(im)
        for i, c in enumerate([(220, 50, 50), (60, 120, 220), (70, 180, 90), (240, 150, 200)]):
            d.rectangle((100 + 350 * i, 100, 380 + 350 * i, 900), fill=c, outline=(10, 10, 10), width=8)
        cls.photo = cls.dir + '/wide.png'
        im.save(cls.photo)

    @classmethod
    def tearDownClass(cls):
        """Removes the photo."""
        super().tearDownClass(); shutil.rmtree(cls.dir, True)

    def warp(self, mode):
        """A fresh page with the straightening open, in the mode given (a4p or a4l)."""
        page = self.open_page()
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]')
        page.click('[data-act="pastock"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.click('[data-act="pawarp"]')
        page.wait_for_selector('.pa-wbox img')
        page.click('[data-act="pawmode"][data-v="%s"]' % mode)
        page.wait_for_selector('.pa-wbox.pa-lock')
        return page

    def drag(self, page, start, end):
        """A mouse drag from one point to another, in small steps."""
        page.mouse.move(*start); page.mouse.down()
        page.mouse.move(*end, steps=6); page.mouse.up()

    def test_each_mode_locks_the_proportions_and_free_unlocks_them(self):
        """A4 portrait, then A4 paysage, then Libre: the zone follows, the hint says what a drag does."""
        page = self.warp('a4p')
        self.assertAlmostEqual(ratio(page.evaluate(HANDLES)), PORTRAIT, delta=0.02)
        self.assertIn('A4', page.inner_text('.pa-warp .hint2'))
        page.click('[data-act="pawmode"][data-v="a4l"]')
        self.assertAlmostEqual(ratio(page.evaluate(HANDLES)), LANDSCAPE, delta=0.02)
        page.click('[data-act="pawfull"]')
        self.assertAlmostEqual(ratio(page.evaluate(HANDLES)), LANDSCAPE, delta=0.02)
        page.click('[data-act="pawmode"][data-v="free"]')
        self.assertEqual(page.locator('.pa-wbox.pa-lock').count(), 0)
        self.assertIn('4 coins', page.inner_text('.pa-warp .hint2'))

    def test_a_corner_slides_on_the_diagonal_and_the_opposite_corner_stays(self):
        """The bottom right corner dragged sideways only: the zone grows or shrinks with the same shape."""
        page = self.warp('a4p')
        page.click('[data-act="pawauto"]')
        c = page.evaluate(HANDLES)
        self.drag(page, c[2], (c[2][0] - 60, c[2][1] - 10))
        n = page.evaluate(HANDLES)
        self.assertAlmostEqual(ratio(n), PORTRAIT, delta=0.02)
        self.assertLess(n[2][1], c[2][1] - 20, 'the corner went up the diagonal too')
        self.assertAlmostEqual(n[0][0], c[0][0], delta=0.5); self.assertAlmostEqual(n[0][1], c[0][1], delta=0.5)

    def test_a_drag_inside_moves_the_zone_and_straighten_gives_a_portrait_page(self):
        """The four corners move together; « Redresser » sets the page in portrait."""
        page = self.warp('a4p')
        c = page.evaluate(HANDLES)
        mid = ((c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2)
        self.drag(page, mid, (mid[0] - 40, mid[1]))
        n = page.evaluate(HANDLES)
        for (x, y), (a, b) in zip(c, n):
            self.assertAlmostEqual(a, x - 40, delta=1.5); self.assertAlmostEqual(b, y, delta=1.5)
        page.click('[data-act="pawok"]')
        page.wait_for_selector('[data-act="paori"][data-v="port"].on')
        self.assertIn('redressée', page.inner_text('[data-act="pawarp"]').lower())
