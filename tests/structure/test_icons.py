# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the icons have the sizes the manifest announces, wear the colours of the interface and, for the maskable one, keep their art in the safe zone."""
import re
import unittest
import xml.etree.ElementTree as ET

import helpers

try:
    from PIL import Image
except ImportError:                                  # Pillow is only needed to draw the icons and to run this test
    Image = None

SIZES = {'icon-180.png': 180, 'icon-192.png': 192, 'icon-512.png': 512, 'icon-512-maskable.png': 512}
TOKENS = ('--accent', '--reserve', '--out', '--fav', '--find')          # pink, cyan, orange, yellow, violet of the Néon theme


def token(name):
    """The colour of a design token of the Néon theme, "#RRGGBB" in capitals."""
    return re.search(name + r':(#[0-9A-Fa-f]{6})', helpers.read('src/css/base/tokens-neon.css')).group(1).upper()


@unittest.skipIf(Image is None, 'Pillow is not installed')
class Icons(unittest.TestCase):
    """The icons are part of the look of the app: they follow the interface."""

    def test_every_icon_has_its_size(self):
        """Square PNG files of 180, 192 and 512 pixels."""
        for name, size in SIZES.items():
            with Image.open(helpers.ROOT + 'assets/' + name) as im:
                self.assertEqual(im.size, (size, size), name)

    def test_the_source_drawing_uses_the_colours_of_the_interface(self):
        """icon.svg is valid and holds the five fluorescent colours of the theme."""
        text = helpers.read('assets/icon.svg')
        ET.fromstring(text)
        for name in TOKENS:
            self.assertIn(token(name), text.upper(), name)

    def test_the_maskable_icon_keeps_its_art_in_the_safe_zone(self):
        """Every bright pixel lies inside the circle of 40 % of the side (what Android never crops)."""
        with Image.open(helpers.ROOT + 'assets/icon-512-maskable.png') as im:
            px, side = im.convert('RGB').load(), im.size[0]
        far = [(x, y) for y in range(side) for x in range(side)
               if max(px[x, y]) > 110 and ((x - side / 2 + .5) ** 2 + (y - side / 2 + .5) ** 2) ** .5 > side * 0.4]
        self.assertEqual(far, [])

    def test_the_background_is_the_black_of_the_interface(self):
        """The four corners are black (at most a faint violet haze), like the screens of the app."""
        with Image.open(helpers.ROOT + 'assets/icon-512.png') as im:
            self.assertTrue(all(max(im.convert('RGB').getpixel(p)) < 40 for p in ((2, 2), (509, 2), (2, 509), (509, 509))))


if __name__ == '__main__':
    unittest.main()
