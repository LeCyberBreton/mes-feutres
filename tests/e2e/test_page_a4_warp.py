# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: a photo taken at an angle can be straightened before the page is made (four corners, found by themselves on a plain background)."""
import shutil
import tempfile

from PIL import Image, ImageDraw

import helpers

CORNERS = [(140, 90), (650, 60), (700, 860), (90, 820)]   # the picture, seen at an angle, in an 800 x 950 photo
PLACES = """(() => { const b = document.querySelector('.pa-wbox').getBoundingClientRect();
  return [...document.querySelectorAll('.pa-h')].map(h => { const r = h.getBoundingClientRect();
    return [100 * (r.x + r.width / 2 - b.x) / b.width, 100 * (r.y + r.height / 2 - b.y) / b.height]; }); })()"""


def tilted(path):
    """A colourful picture with black lines, drawn as a quadrilateral on a plain grey wall. Written to `path` (PNG)."""
    im = Image.new('RGB', (800, 950), (196, 198, 200))
    pic = Image.new('RGB', (400, 600), (250, 220, 90))
    d = ImageDraw.Draw(pic)
    for i, c in enumerate([(220, 50, 50), (60, 120, 220), (70, 180, 90), (240, 150, 200)]):
        d.rectangle((20 + 90 * i, 40, 100 + 90 * i, 560), fill=c, outline=(10, 10, 10), width=6)
    coeffs = _coeffs(CORNERS, [(0, 0), (400, 0), (400, 600), (0, 600)])
    warped = pic.transform(im.size, Image.PERSPECTIVE, coeffs, Image.BILINEAR)
    mask = Image.new('L', im.size, 0)
    ImageDraw.Draw(mask).polygon(CORNERS, fill=255)
    im.paste(warped, (0, 0), mask)
    im.save(path)
    return path


def _coeffs(dst, src):
    """The 8 coefficients PIL wants: output pixel (in dst) -> input pixel (in src)."""
    import numpy
    a, b = [], []
    for (x, y), (u, v) in zip(dst, src):
        a += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        b += [u, v]
    return numpy.linalg.solve(numpy.array(a, float), numpy.array(b, float)).tolist()


class PageA4Warp(helpers.AppCase):
    """Straightening: corners proposed, dragged, applied, then the page is made from the straight picture."""

    @classmethod
    def setUpClass(cls):
        """Draws the photo."""
        super().setUpClass()
        cls.dir = tempfile.mkdtemp(prefix='feutres-warp-')
        cls.photo = tilted(cls.dir + '/tilted.png')

    @classmethod
    def tearDownClass(cls):
        """Removes the photo."""
        super().tearDownClass(); shutil.rmtree(cls.dir, True)

    def open_warp(self, page):
        """Opens the sheet, gives the photo and opens the straightening."""
        page.click('[data-act="tab"][data-k="pro"]')
        page.click('.pj-cl[data-act="pa"]')
        page.click('[data-act="pamore"]')
        page.click('[data-act="pastock"]')
        page.set_input_files('[data-in="pafile"]', self.photo)
        page.wait_for_selector('[data-act="pawarp"]')
        page.click('[data-act="pawarp"]')
        page.wait_for_selector('.pa-wbox img')

    def test_the_corners_are_found_on_a_plain_background(self):
        """The four handles land within 3 % of the corners of the picture."""
        page = self.last_open()
        got = page.evaluate(PLACES)
        self.assertEqual(len(got), 4)
        for (x, y), (gx, gy) in zip(CORNERS, got):
            self.assertAlmostEqual(gx, 100 * x / 800, delta=3)
            self.assertAlmostEqual(gy, 100 * y / 950, delta=3)

    def test_a_dragged_corner_moves_and_the_straight_photo_makes_a_page(self):
        """A drag moves a handle; « Redresser » keeps the new photo; the page is made from it, cut in mystery cells."""
        page = self.last_open()
        h = page.locator('.pa-h[data-h="0"]').bounding_box()
        page.mouse.move(h['x'] + 15, h['y'] + 15)
        page.mouse.down()
        page.mouse.move(h['x'] + 25, h['y'] + 25, steps=4)
        page.mouse.up()
        left = page.evaluate(PLACES)[0][0]
        self.assertGreater(left, 100 * CORNERS[0][0] / 800 + 0.5)
        page.click('[data-act="pawok"]')
        page.wait_for_selector('[data-act="pastart"]:not([disabled])')
        self.assertIn('redressée', page.inner_text('[data-act="pawarp"]').lower())
        page.click('[data-act="papre"][data-v="normal"]'); page.click('[data-act="pacell"][data-v="9"]')
        self.assertIn('cellules', page.inner_text('.pa-set')); page.click('[data-act="pastart"]')
        page.wait_for_selector('.pa-pg', timeout=90000)

    def last_open(self):
        """A fresh page with the straightening open."""
        page = self.open_page()
        self.open_warp(page)
        return page
