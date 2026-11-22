# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Putting the pieces together: the three variants of the page."""
from . import head
from .markers import drop_blocks, strip_markers
from .render import render

PLAIN_TITLE = '<title>Mes feutres</title>\n'


def standalone_js(code, seed):
    """The JavaScript of a page that runs by itself: standalone flag on, seed in place, marker lines removed."""
    code = code.replace('/*STANDALONE*/false', '/*STANDALONE*/true')
    assert code.count('/*SEED*/null') == 1, 'the slot of the sample data is missing in the JavaScript'
    code = code.replace('/*SEED*/null', '/*SEED*/' + seed)
    assert '/*STANDALONE*/true' in code
    return strip_markers(code)


def page(variant, parts, seed='null'):
    """One page. variant: 'artifact' (Claude artifact: no standalone code) or 'standalone' (with install tags).
    parts: what sources.parts.load() returns. seed: JSON text of the sample data ('null' = an empty notebook)."""
    standalone = variant == 'standalone'
    code = standalone_js(parts['js'], seed) if standalone else drop_blocks(parts['js'])
    return render('page.html', notice=head.notice(parts['version']), extra=head.extra() if standalone else '',
                  css=parts['css'], cat=parts['cat'], core=code)


def public(standalone_html, version):
    """The public page: the standalone page with the link-preview tags in place of the plain title."""
    assert standalone_html.count(PLAIN_TITLE) == 1
    return standalone_html.replace(PLAIN_TITLE, head.share(version), 1)
