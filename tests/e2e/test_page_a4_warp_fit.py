# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: while a photo is straightened, the photo, its four corners, the choice of the zone and the buttons all show at once, without scrolling or overlapping."""
import shutil
import tempfile

from PIL import Image

import helpers

MEASURE = """(() => { const r = s => document.querySelector(s).getBoundingClientRect(), s = document.querySelector('.sh-scroll');
  const all = [...document.querySelectorAll('.pa-wacts button, .pa-h, .pa-wmode button')].map(e => e.getBoundingClientRect());
  const b = r('.pa-wbox'), top = s.getBoundingClientRect().top;
  const hint = r('.pa-warp .hint2'), first = r('.pa-wacts button');
  const apart = (u, v) => v.top >= u.bottom - 1 || v.left >= u.right || v.right <= u.left;
  const mode = r('.pa-wmode .seg'), clear = apart(hint, first) && apart(hint, mode) && apart(mode, first) && apart(mode, b);
  return { clear, scroll: s.scrollHeight - s.clientHeight, ratio: b.width / b.height, height: b.height,
    inside: all.every(a => a.left >= 0 && a.right <= innerWidth && a.top >= top && a.bottom <= innerHeight) }; })()"""


class PageA4WarpFit(helpers.AppCase):
    """The straightening fits the screen, with a tall or a wide photo, on small and sideways phones."""

    def test_everything_shows_without_scrolling(self):
        """No scroll, handles and buttons on screen, the box keeps the shape of the photo."""
        folder = tempfile.mkdtemp(prefix='feutres-fit-')
        self.addCleanup(shutil.rmtree, folder, True)
        for w, h in [(900, 2000), (1500, 2000), (2000, 1200)]:
            photo = '%s/%dx%d.png' % (folder, w, h)
            Image.new('RGB', (w, h), (180, 90, 60)).save(photo)
            for size in [(390, 844), (360, 640), (320, 568), (844, 390)]:
                with self.subTest(photo=(w, h), screen=size):
                    page = self.open_page(size=size)
                    page.click('[data-act="tab"][data-k="pro"]')
                    page.click('.pj-cl[data-act="pa"]')
                    page.click('[data-act="pamore"]')
                    page.click('[data-act="pastock"]')
                    page.set_input_files('[data-in="pafile"]', photo)
                    page.click('[data-act="pawarp"]')
                    page.wait_for_selector('.pa-wbox img')
                    page.click('[data-act="pawfull"]')
                    page.wait_for_timeout(500)
                    got = page.evaluate(MEASURE)
                    self.assertLessEqual(got['scroll'], 1, got)
                    self.assertTrue(got['inside'], got)
                    self.assertTrue(got['clear'], got)
                    self.assertAlmostEqual(got['ratio'], w / h, delta=0.02)
                    self.assertGreater(got['height'], 100, got)
                    page.context.close()
