# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The service worker: opens the app without a network after the first visit."""
from .render import render


def sw_js(build, keep=(), files=()):
    """The worker for a page with a given build number; a new page gets a new cache name, so old copies are dropped,
    and the worker announces its build to the open pages when it takes over. keep: files of the site kept only on a device
    that asks for them, and carried over to the next version there (the public site: en.js, for English readers). files: more
    files cached on every device at install (the public site: guide-fr.js, visite.js)."""
    return render('sw.js', cache='feutres-' + build, build=build, keep=', '.join("'./%s'" % name for name in keep),
                  files=''.join(", './%s'" % name for name in files))
