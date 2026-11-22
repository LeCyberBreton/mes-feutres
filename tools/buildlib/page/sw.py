# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The service worker: opens the app without a network after the first visit."""
from .render import render


def sw_js(build):
    """The worker for a page with a given build number; a new page gets a new cache name, so old copies are dropped,
    and the worker announces its build to the open pages when it takes over."""
    return render('sw.js', cache='feutres-' + build, build=build)
