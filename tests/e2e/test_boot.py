# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the app starts without a single error in the console, in both languages and both themes, and serves what it needs to be installed."""
import json
import re

import helpers


class Boot(helpers.AppCase):
    """The first screen."""

    def labels(self, page):
        """The names of the four buttons of the bottom bar, without their numbers."""
        return [re.sub(r'\s*\d+$', '', t.strip()) for t in page.eval_on_selector_all('.bbar .bb', 'els => els.map(e => e.textContent)')]

    def test_french_start_has_the_bottom_bar_and_no_inline_style(self):
        """Projets, Collection, À racheter, Menu (numbers aside); and not one element carries a style attribute."""
        page = self.open_page()
        self.assertEqual(self.labels(page), ['Projets', 'Collection', 'À racheter', 'Menu'])
        self.assertEqual(page.evaluate("document.querySelectorAll('[style]').length"), 0)
        self.assertTrue(page.title().startswith('Mes feutres'))

    def test_an_english_browser_gets_english(self):
        """The language follows the browser."""
        self.assertEqual(self.labels(self.open_page(locale='en-US')), ['Projects', 'Collection', 'Shopping list', 'Menu'])

    def test_the_light_theme_is_the_default_when_nothing_was_chosen(self):
        """Since 2.10 a device with no choice starts in the light theme."""
        self.assertEqual(self.open_page().evaluate("document.documentElement.dataset.theme"), 'light')

    def test_the_light_theme_is_light_and_the_neon_one_is_black(self):
        """The theme chosen on this device colours the page."""
        dark = self.open_page(theme='neon').evaluate("getComputedStyle(document.documentElement).backgroundColor")
        light = self.open_page(theme='light').evaluate("getComputedStyle(document.documentElement).backgroundColor")
        self.assertEqual(dark, 'rgb(0, 0, 0)')
        self.assertGreater(int(re.findall(r'\d+', light)[0]), 200)

    def test_the_files_of_the_installed_app_are_served(self):
        """The manifest, its icons and the service worker answer, and the icons are the ones of the manifest."""
        page = self.open_page()
        get = lambda name: page.request.get(self.server.url + name)
        manifest = json.loads(get('manifest.webmanifest').text())
        for icon in manifest['icons']:
            self.assertEqual(get(icon['src']).status, 200, icon['src'])
        self.assertEqual(get('sw.js').status, 200)
        self.assertEqual(get('icon-180.png').status, 200)

    def test_the_page_and_its_worker_carry_the_same_build_number(self):
        """The banner « Nouvelle version » depends on it."""
        page = self.open_page()
        build = page.get_attribute('meta[name="build"]', 'content')
        self.assertRegex(build, r'^[0-9a-f]{8}$')
        self.assertIn("'feutres-%s'" % build, page.request.get(self.server.url + 'sw.js').text())


if __name__ == '__main__':
    import unittest
    unittest.main()
