# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The build number: ties a page to the service worker that was made with it."""
import hashlib

BUILD_SLOT = '@@BUILD@@'


def stamp(html):
    """Gives an installable page its build number (the first eight characters of the hash of the page with the
    slot still in place) and returns (page with the number, number). The service worker carries the same
    number, so the page can tell when the worker that took over is not the one that served it."""
    assert html.count(BUILD_SLOT) == 1, 'the build slot is missing in the page'
    build = hashlib.sha1(html.encode('utf-8')).hexdigest()[:8]
    return html.replace(BUILD_SLOT, build), build
