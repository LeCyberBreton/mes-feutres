# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the GuangNa High Gloss 1 mm gel pens are in the catalogue as ten packs of twelve, with the colours read on the swatch charts."""
import helpers


class GlossCatalog(helpers.AppCase):
    """The product sheet of the High Gloss pens."""

    def test_the_product_has_ten_packs_and_the_empty_pens_keep_no_colour(self):
        """Ten packs of twelve; the first one has all its colours, G36 of the second has a number but none."""
        page = self.open_page()
        page.click('.pcard[data-pid="guangna-gel-hg"]')
        page.wait_for_selector('.setc')
        self.assertEqual(page.locator('.setc').count(), 10)
        self.assertIn('Gel', page.inner_text('[data-r="psub"]'))
        self.assertEqual(page.locator('.dotb').count(), 12)
        self.assertEqual(page.locator('.dotb.unk, .dotb .unk').count(), 0)
        page.click('.setc:has-text("G25")')
        page.wait_for_selector('.dotb[data-num="G36"]')
        self.assertEqual(page.locator('.dotb[data-num="G36"].unk, .dotb[data-num="G36"] .unk').count(), 1)
        self.assertEqual(page.locator('.dotb.unk, .dotb .unk').count(), 1)


if __name__ == '__main__':
    import unittest
    unittest.main()
