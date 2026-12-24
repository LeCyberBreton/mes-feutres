# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The screenshots of docs/img (README, install screen of the public site): the site is built, served, and every screen is shot in each language with invented data."""
import os
import shutil

from playwright.sync_api import sync_playwright

from buildlib import config
from . import screens_a4, screens_data, screens_flows, screens_page, screens_warp

OUT = config.ROOT + 'docs/img/'


def shoot_language(browser, url, lang, only):
    """Shoots the screens of one language into docs/img/<lang>/ (only: the names asked for, or None for all)."""
    want = lambda name: not only or name in only
    for name, theme, notebook, go, flow, both in screens_flows.SIMPLE:
        if want(name) and (lang == 'fr' or both):
            page = screens_page.open_page(browser, url, lang, notebook(), theme, go)
            flow(page, '%s%s/%s.png' % (OUT, lang, name))
            page.context.close()
    if want('project'):
        page = screens_page.open_page(browser, url, lang, screens_data.collection(), 'neon')
        screens_a4.project(page, '%s%s/project.png' % (OUT, lang))
        page.context.close()
    if want('warp'):
        page = screens_page.open_page(browser, url, lang, screens_data.collection(), 'light')
        screens_warp.warp(page, '%s%s/warp.png' % (OUT, lang))
        page.context.close()
    if want('a4') or want('solution'):
        page = screens_page.open_page(browser, url, lang, screens_data.collection(), 'light')
        screens_a4.a4_and_solution(page, ['%s%s/%s.png' % (OUT, lang, n) for n in ('a4', 'solution')])
        page.context.close()


def run(langs=('fr', 'en'), only=None):
    """Builds the site, serves it and shoots every screen in the languages given (only: the screens to redo, such as {'cart'})."""
    folder, tmp = screens_page.build_site()
    url, httpd = screens_page.serve(folder)
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(args=['--no-sandbox'])
            for lang in langs:
                print(lang)
                shoot_language(browser, url, lang, only)
            browser.close()
    finally:
        httpd.shutdown()
        shutil.rmtree(tmp, True)
