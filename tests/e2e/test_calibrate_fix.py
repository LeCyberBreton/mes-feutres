# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: what « Mesurer ma gamme » got wrong can be fixed row by row before anything is saved."""
import unittest

from calibrate_case import INKS, CalibrateCase, close


class CalibrateFix(CalibrateCase):
    """The row menu, the swap and the rows that look wrong."""

    def test_a_forgotten_marker_is_skipped_from_its_row_menu(self):
        """Eleven strokes for twelve markers: the summary says so, « Pas d’aplat pour ce feutre » realigns the rows."""
        page = self.start()
        self.photograph(page, skip=(4,))
        self.assertIn('11 aplats lus pour 12 feutres : 1 feutre sans aplat', page.inner_text('.cal-sum'))
        self.assertIn('Vérifie les numéros sur la photo', page.inner_text('.cal-sum'))
        page.click('.cal-row[data-i="4"]')
        page.click('.mi:has-text("Pas d’aplat pour ce feutre")')
        self.assertIn('Pas d’aplat', page.inner_text('.cal-row[data-i="4"]'))
        self.assertEqual(page.locator('.cal-r.none').count(), 1)
        page.click('[data-act="calsave"]')
        saved = self.colours(page)
        self.assertEqual(len(saved), 11)
        self.assertNotIn('mine1:5', saved)
        self.assertTrue(close(saved['mine1:6'], INKS[5]))

    def test_two_rows_are_swapped_with_two_touches(self):
        """Touch a row, choose « Échanger », touch the other row: the colours change places in the pins and in the save."""
        page = self.start()
        self.photograph(page)
        page.click('.cal-row[data-i="1"]')
        page.click('.mi:has-text("Échanger avec une autre ligne")')
        self.assertIn('Touche la ligne avec laquelle échanger', page.inner_text('.cal-sum'))
        page.click('.cal-row[data-i="2"]')
        page.click('[data-act="calsave"]')
        saved = self.colours(page)
        self.assertTrue(close(saved['mine1:2'], INKS[2]) and close(saved['mine1:3'], INKS[1]))

    def test_a_stroke_that_looks_like_another_marker_is_not_saved_until_confirmed(self):
        """Markers that already have a colour: strokes in the wrong order are flagged and left out of the save; « Échanger » fixes both."""
        own = {'c': {'mine1:%d' % (i + 1): INKS[i] for i in range(12)}}
        wrong = list(INKS)
        wrong[0], wrong[1] = INKS[1], INKS[0]
        page = self.start(**own)
        self.photograph(page, colours=wrong)
        self.assertEqual(page.locator('.cal-r .pj-warn').count(), 2)
        self.assertIn('Enregistrer 10 couleurs', page.inner_text('[data-act="calsave"]'))
        page.click('.cal-r:has([data-i="0"]) [data-act="calfix"]')
        self.assertEqual(page.locator('.cal-r .pj-warn').count(), 0)
        self.assertIn('Enregistrer 12 couleurs', page.inner_text('[data-act="calsave"]'))

    def test_a_doubt_that_is_kept_is_saved_with_what_was_read(self):
        """« Garder » says the order is right after all: the colour read goes in, whatever the marker looked like before."""
        own = {'c': {'mine1:%d' % (i + 1): INKS[i] for i in range(12)}}
        wrong = list(INKS)
        wrong[0], wrong[1] = INKS[1], INKS[0]
        page = self.start(**own)
        self.photograph(page, colours=wrong)
        page.click('.cal-r:has([data-i="0"]) [data-act="calok"]')
        self.assertIn('Enregistrer 11 couleurs', page.inner_text('[data-act="calsave"]'))
        page.click('[data-act="calsave"]')
        self.assertTrue(close(self.colours(page)['mine1:1'], INKS[1]))


if __name__ == '__main__':
    unittest.main()
