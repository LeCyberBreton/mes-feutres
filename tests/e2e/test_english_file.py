# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the English translations are a file (en.js) that the public site loads only for readers whose language is English, or when they switch to English."""
import helpers


class EnglishFile(helpers.AppCase):
    """Loading of en.js."""

    @staticmethod
    def loaded(page):
        """The files the page has loaded, by name."""
        return page.evaluate("performance.getEntriesByType('resource').map(e => e.name.split('/').pop().split('?')[0])")

    def test_a_french_reader_never_loads_the_english_file(self):
        """No request for en.js, and the page is in French."""
        page = self.open_page(locale='fr-FR')
        self.assertNotIn('en.js', self.loaded(page))
        self.assertIn('À racheter', page.inner_text('.bbar'))

    def test_an_english_reader_gets_the_file_before_the_page_starts(self):
        """en.js is loaded and the page is in English from the first screen."""
        page = self.open_page(locale='en-US')
        self.assertIn('en.js', self.loaded(page))
        self.assertIn('Shopping list', page.inner_text('.bbar'))
        self.assertNotIn('À racheter', page.inner_text('.bbar'))

    def guide(self, page):
        """The titles and the text of the guide."""
        page.click('[data-act="help"]')
        page.wait_for_selector('.sheet details.hp')
        return page.eval_on_selector_all('.sheet details.hp', 'l => l.map(d => d.textContent).join(" | ")')

    def test_the_english_guide_comes_with_the_file(self):
        """The page of the public site does not hold it; an English reader reads it all the same."""
        page = self.open_page(locale='en-US')
        self.assertNotIn('What is this app for?', page.content())
        text = self.guide(page)
        self.assertIn('What is this app for?', text)
        self.assertIn('A4 coloring page', text)

    def test_the_guide_is_in_english_after_switching(self):
        """From French: the guide follows the language once en.js is there."""
        page = self.open_page(locale='fr-FR')
        self.switch(page)
        page.wait_for_function("document.documentElement.lang === 'en'")
        self.assertIn('What is this app for?', self.guide(page))

    def switch(self, page):
        """Menu, then English."""
        page.click('.bbar [data-act="hmenu"]')
        page.click('.mi:has-text("Langue")')
        page.click('.mi:has-text("English")')

    def test_switching_to_english_loads_the_file_then_the_page_changes(self):
        """From French: en.js is fetched, then the screens are in English, and a reload keeps English."""
        page = self.open_page(locale='fr-FR')
        self.switch(page)
        page.wait_for_function("document.documentElement.lang === 'en'")
        self.assertIn('en.js', self.loaded(page))
        self.assertNotIn('À racheter', page.inner_text('.bbar'))
        page.wait_for_timeout(300)
        page.reload()
        page.wait_for_selector('.bbar')
        self.assertEqual(page.evaluate("document.documentElement.lang"), 'en')
        self.assertNotIn('À racheter', page.inner_text('.bbar'))

    def test_without_a_connection_the_switch_says_so_and_stays_in_french(self):
        """A failed load shows a message in French and changes nothing."""
        page = self.open_page(locale='fr-FR')
        page.context.route('**/en.js*', lambda route: route.abort())
        self.switch(page)
        page.wait_for_selector('#toast.on')
        self.assertIn('connexion', page.inner_text('#toast'))
        self.assertEqual(page.evaluate("document.documentElement.lang"), 'fr')
        self.errors.clear()                                  # the refused request is the point of the test

    def test_an_english_reader_keeps_english_without_a_connection(self):
        """The page asks the service worker to keep en.js; offline, with no browser cache, the app still opens in English."""
        page = self.open_page(locale='en-US')
        page.wait_for_function("caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys())))).then(a => a.flat().some(r => /en\\.js/.test(r.url)))", polling=200)
        cdp = page.context.new_cdp_session(page)
        cdp.send('Network.clearBrowserCache')
        page.context.set_offline(True)
        page.reload()
        page.wait_for_selector('.bbar')
        self.assertNotIn('À racheter', page.inner_text('.bbar'))
