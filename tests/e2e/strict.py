# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Lets the tests look into a page that has the strict security policy of the real site, without loosening that policy."""
import time

# The policy forbids reading a blob: address: the page keeps what it made, for the tests only. The app itself never calls fetch().
KEEP_BLOBS = """(() => { const made = {}, make = URL.createObjectURL.bind(URL), get = window.fetch.bind(window);
URL.createObjectURL = b => { const u = make(b); made[u] = b; return u; };
window.fetch = (u, o) => (made[u] ? Promise.resolve(new Response(made[u])) : get(u, o)); })();"""


def wait_for(page, expression, arg=None, timeout=30000, polling=100):
    """page.wait_for_function() without eval() in the page, which the policy forbids: asks again until the answer is true."""
    end = time.monotonic() + timeout / 1000
    while not page.evaluate(expression, arg):
        if time.monotonic() > end:
            raise AssertionError('still false after %d ms: %s' % (timeout, expression))
        page.wait_for_timeout(polling)


def adapt(page):
    """Replaces page.wait_for_function() by wait_for()."""
    page.wait_for_function = lambda expression, **options: wait_for(page, expression, **options)
    return page
