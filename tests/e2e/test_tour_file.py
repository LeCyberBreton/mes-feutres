# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the public site serves the texts of the guided tours as a file (visite.js), fetched when a tour starts and kept by the service worker for offline use; the page itself no longer holds them."""
import helpers

CACHED = ("caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.match('./visite.js', { ignoreSearch: true })))))"
          ".then(l => l.some(Boolean))")


class TourFile(helpers.AppCase):
    """Loading of visite.js."""

    @staticmethod
    def loaded(page):
        """The files the page has loaded, by name."""
        return page.evaluate("performance.getEntriesByType('resource').map(e => e.name.split('/').pop().split('?')[0])")

    def test_the_tour_comes_when_it_starts(self):
        """Not in the page, not loaded by someone who has seen the tour; starting it brings the file once."""
        page = self.open_page()
        self.assertNotIn('Ton stock d’un coup d’œil', page.content())
        self.assertNotIn('visite.js', self.loaded(page))
        for _ in range(2):
            page.click('[data-act="help"]')
            page.click('.hptour')
            page.wait_for_selector('#tour-t:has-text("Bienvenue dans Mes feutres")')
            page.keyboard.press('Escape')
            page.wait_for_selector('#tour', state='detached')
            page.wait_for_timeout(400)
        self.assertEqual(self.loaded(page).count('visite.js'), 1)

    def test_a_first_visit_starts_the_tour_by_itself(self):
        """An empty notebook that has seen nothing: the tour opens without a tap."""
        page = self.open_page(nb=helpers.notebook(f={}), section=None)
        page.wait_for_selector('#tour-t:has-text("Bienvenue dans Mes feutres")')

    def test_without_a_connection_the_app_says_so(self):
        """The file cannot be fetched and is not kept yet: a message, and the app stays usable."""
        page = self.open_page()
        page.wait_for_function(CACHED, timeout=30000)
        page.evaluate("caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))")
        page.context.route('**/visite.js*', lambda route: route.abort())
        page.click('[data-act="help"]')
        page.click('.hptour')
        page.wait_for_selector('#toast.on:has-text("connexion")')
        self.assertEqual(page.locator('#tour').count(), 0)
        self.errors.clear()                                 # the browser itself reports the request that was cut

    def test_the_service_worker_keeps_the_tour_from_the_start(self):
        """Once the service worker is installed, the tour is in its cache before anyone started it."""
        page = self.open_page()
        page.wait_for_function(CACHED, timeout=30000)
        self.assertNotIn('visite.js', self.loaded(page))
