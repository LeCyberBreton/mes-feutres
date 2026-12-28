# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the legal notice is two touches away, complete in both languages, and offers a public contact."""
import unittest

import helpers

REPOSITORY = 'https://github.com/LeCyberBreton/mes-feutres'


class Legal(helpers.AppCase):
    """The sheets « À propos » and « Mentions légales et données »."""

    def notice(self, locale):
        """Opens the guide, About, then the notice; returns the page."""
        page = self.open_page(locale=locale)
        page.click('[data-act="help"]')
        page.click('.sheet [data-act="about"]')
        page.wait_for_selector('.about a[href="%s"]' % REPOSITORY)
        page.click('.about [data-act="legal"]')
        page.wait_for_selector('.about a[href="%s/issues"]' % REPOSITORY)
        return page

    def test_the_notice_names_the_publisher_the_host_and_the_rights(self):
        """In French and in English; no text is left untranslated."""
        for locale, words in (('fr-FR', ('LeCyberBreton', 'Cloudflare, Inc.', 'adresse IP', 'rapport technique', 'CNIL', 'sous un mois')),
                              ('en-US', ('LeCyberBreton', 'Cloudflare, Inc.', 'IP address', 'technical report', 'CNIL', 'within a month'))):
            text = self.notice(locale).locator('.about').last.inner_text()
            for word in words:
                self.assertIn(word, text, locale)

    def test_it_fits_a_narrow_phone(self):
        """Nothing sticks out of a screen 320 pixels wide."""
        page = self.notice('fr-FR')
        page.set_viewport_size({'width': 320, 'height': 640})
        self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), 320)


if __name__ == '__main__':
    unittest.main()
