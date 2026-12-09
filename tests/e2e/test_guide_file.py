# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Rule: the public site serves the French guide as a file (guide-fr.js), fetched the first time the guide opens and kept by the service worker for offline use; the page itself no longer holds it."""
import helpers


class GuideFile(helpers.AppCase):
    """Loading of guide-fr.js."""

    @staticmethod
    def loaded(page):
        """The files the page has loaded, by name."""
        return page.evaluate("performance.getEntriesByType('resource').map(e => e.name.split('/').pop().split('?')[0])")

    def test_the_french_guide_comes_when_the_guide_opens(self):
        """Not in the page, not loaded at start; opening the guide brings it, with its sections, and opening it again needs nothing more."""
        page = self.open_page(locale='fr-FR')
        self.assertNotIn('À quoi sert cette appli ?', page.content())
        self.assertNotIn('guide-fr.js', self.loaded(page))
        page.click('[data-act="help"]')
        page.wait_for_selector('.sheet details.hp')
        text = page.eval_on_selector_all('.sheet details.hp', 'l => l.map(d => d.textContent).join(" | ")')
        self.assertIn('À quoi sert cette appli ?', text)
        self.assertIn('Page A4 à colorier', text)
        self.assertEqual(self.loaded(page).count('guide-fr.js'), 1)
        page.keyboard.press('Escape')
        page.wait_for_selector('.sheet', state='detached')
        page.wait_for_timeout(400)
        page.click('[data-act="help"]')
        page.wait_for_selector('.sheet details.hp')
        self.assertEqual(self.loaded(page).count('guide-fr.js'), 1)

    def test_the_service_worker_keeps_the_guide_from_the_start(self):
        """Once the service worker is installed, the guide is in its cache before anyone opened it: the guide works offline."""
        page = self.open_page(locale='fr-FR')
        page.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.controller !== undefined", timeout=15000)
        page.wait_for_function("caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.match('./guide-fr.js', { ignoreSearch: true }))))).then(l => l.some(Boolean))", timeout=30000)
        self.assertNotIn('guide-fr.js', self.loaded(page))
