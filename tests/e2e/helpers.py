# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Shared by the end-to-end tests: a test case that drives the app in Chromium (Playwright); the site is built by build_site.py, served by server.py."""
import json
import os
import unittest

from build_site import FLAGS, ROOT, notebook, site      # noqa: F401  (the tests import them from here)
from server import Server
from strict import KEEP_BLOBS, adapt


class AppCase(unittest.TestCase):
    """A test that drives the app in a browser; every test opens its own page with open_page(). Skipped when Playwright or Chromium is missing."""
    folder = None                                           # the site to serve (default: the public build)

    @classmethod
    def setUpClass(cls):
        """Starts the server and the browser."""
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            raise unittest.SkipTest('Playwright is not installed')
        cls.pw = sync_playwright().start()
        try:
            # CHROME_PATH: a browser already on the machine; without it, the one Playwright downloaded
            cls.browser = cls.pw.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None, args=['--no-sandbox'])
        except Exception as err:                            # no browser that starts: nothing to run
            cls.pw.stop()
            raise unittest.SkipTest('Chromium cannot start: %s' % str(err)[:80])
        cls.server = Server(cls.folder or site())

    @classmethod
    def tearDownClass(cls):
        """Stops the browser and the server."""
        cls.browser.close()
        cls.pw.stop()
        cls.server.stop()

    def setUp(self):
        """No page open, no error seen."""
        self.errors, self.contexts = [], []

    def tearDown(self):
        """Closes the pages; a test fails when the app wrote an error or a warning in the console."""
        for ctx in self.contexts:
            ctx.close()
        self.assertEqual(self.errors, [], 'errors in the console')

    def open_page(self, locale='fr-FR', nb=None, theme=None, size=(390, 844), wait='.bbar', section='col'):
        """Opens the app in a new browser profile holding the notebook `nb` (an empty one by default); returns the page.
        The app opens on Projets; `section` « col » then shows Collection (where most tests start), None keeps Projets."""
        ctx = self.browser.new_context(viewport={'width': size[0], 'height': size[1]}, locale=locale, accept_downloads=True)
        self.contexts.append(ctx)
        js = "try{ if(!localStorage.getItem('feutres-v1')) localStorage.setItem('feutres-v1', %s); %s }catch(e){}" % (
            json.dumps(json.dumps(nb or notebook())), "localStorage.setItem('feutres-theme', '%s');" % theme if theme else '')
        ctx.add_init_script(js)
        ctx.add_init_script(KEEP_BLOBS)
        page = adapt(ctx.new_page())
        page.on('pageerror', lambda e: self.errors.append(('pageerror', str(e))))
        page.on('console', lambda m: self.errors.append((m.type, m.text)) if m.type in ('error', 'warning') else None)
        page.goto(self.server.url + 'index.html')
        page.wait_for_selector(wait)
        if section == 'col' and page.locator('.bbar [data-k="col"]').count():
            page.click('.bbar [data-k="col"]')
            page.wait_for_selector('body[data-tab="col"]')
        return page

    def scan(self, page, path):
        """Opens Projets, taps the picture button, gives the picture, chooses « Trouver les feutres », waits for the colours; returns how they were read (the line of the card « Lecture des couleurs »)."""
        page.click('.bbar [data-act="tab"][data-k="pro"]')
        with page.expect_file_chooser() as chooser:
            page.click('.fab-pj')
        chooser.value.set_files(path)
        page.click('[data-act="pjnfind"]')
        page.wait_for_selector('.pjr', timeout=30000)
        return page.inner_text('.pj-rh small')
