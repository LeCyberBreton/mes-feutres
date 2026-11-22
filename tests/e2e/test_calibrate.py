# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: « Mesurer ma gamme » reads strokes on white paper, shows what it understood and saves nothing before the person says so."""
import unittest

from calibrate_case import INKS, CalibrateCase, close


class Calibrate(CalibrateCase):
    """The first screen, the photo, the check screen and the save."""

    def test_the_first_screen_proposes_the_next_markers_and_explains_the_drawing(self):
        """Twelve markers to start with, the instructions, and a photo button that is off when no number is left."""
        page = self.start()
        text = page.inner_text('#layers > .scrim:last-child')
        self.assertIn('12 feutres : 1 → 12', text)
        self.assertIn('environ 1 × 3 cm', text)
        self.assertEqual(page.input_value('[data-in="calnums"]'), '1-12')
        page.fill('[data-in="calnums"]', '99-100')
        page.keyboard.press('Tab')
        self.assertTrue(page.is_disabled('[data-act="calpick"]'))
        self.assertIn('Aucun numéro valide', page.inner_text('[data-r="calhint"]'))
        page.fill('[data-in="calnums"]', '1-3')
        page.keyboard.press('Tab')
        self.assertFalse(page.is_disabled('[data-act="calpick"]'))
        self.assertIn('3 feutres : 1 → 3', page.inner_text('[data-r="calhint"]'))

    def test_the_colours_read_are_checked_then_saved_and_can_be_undone(self):
        """Twelve strokes for twelve markers: one pin each, a save button that counts them, and nothing saved before the tap."""
        page = self.start()
        self.photograph(page)
        self.assertEqual(page.locator('.cal-row').count(), 12)
        self.assertEqual(page.locator('.cal-pin').count(), 12)
        self.assertIn('12 aplats lus pour 12 feutres : tout est en face.', page.inner_text('.cal-sum'))
        self.assertEqual(self.colours(page), {}, 'nothing is saved before the button')
        page.click('[data-act="calsave"]')
        page.wait_for_selector('[data-act="calsave"]', state='detached')
        self.assertIn('12 couleurs mesurées', page.inner_text('.toast'))
        saved = self.colours(page)
        self.assertEqual(len(saved), 12)
        for i, ink in enumerate(INKS):
            self.assertTrue(close(saved['mine1:%d' % (i + 1)], ink), '%d: %s is not %s' % (i + 1, saved['mine1:%d' % (i + 1)], ink))
        page.click('.toast button')
        self.assertEqual(self.colours(page), {})

    def test_a_blank_sheet_says_what_is_missing(self):
        """No stroke on the paper: a message, and the first screen is still there."""
        page = self.start()
        self.photograph(page, wait='.toast:has-text("Aucun aplat repéré")', colours=[])
        self.assertEqual(page.locator('.cal-row').count(), 0)
        self.assertEqual(page.locator('[data-act="calpick"]').count(), 1)


if __name__ == '__main__':
    unittest.main()
