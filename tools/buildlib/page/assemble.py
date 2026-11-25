# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Putting the pieces together: the three variants of the page."""
import hashlib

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


def english_loader(dictionary):
    """The tag that loads en.js, before the page script, for a reader whose language is English (the same choice as
    detectLang() in i18n/lang.js). The address carries a fingerprint of the dictionary, so a changed one is fetched anew."""
    key = hashlib.sha1(dictionary.encode('utf-8')).hexdigest()[:8]
    return ("<script>(function(){var s='';try{s=localStorage.getItem('feutres-lang')||''}catch(e){}"
            "if(s!=='en'&&s!=='fr'){var n='';try{n=String((navigator.languages&&navigator.languages[0])||navigator.language||'')}catch(e){}"
            "s=/^fr([-_]|$)/i.test(n)?'fr':'en'}if(s==='en')document.write('<script src=\"en.js?v=%s\"><\\/script>')})()</script>\n" % key)


def page(variant, parts, seed='null', lean=False):
    """One page. variant: 'artifact' (Claude artifact: no standalone code) or 'standalone' (with install tags).
    parts: what sources.parts.load() returns. seed: JSON text of the sample data ('null' = an empty notebook).
    lean: the English dictionary is not in the page: it is a file (en.js) loaded for English readers (public site)."""
    standalone = variant == 'standalone'
    source = parts['js_lean'] if lean else parts['js']
    code = standalone_js(source, seed) if standalone else drop_blocks(source)
    return render('page.html', notice=head.notice(parts['version']), extra=head.extra() if standalone else '', lang=english_loader(parts['en']) if lean else '',
                  css=parts['css'], cat=parts['cat'], core=code)


def public(standalone_html, version):
    """The public page: the standalone page with the link-preview tags in place of the plain title."""
    assert standalone_html.count(PLAIN_TITLE) == 1
    return standalone_html.replace(PLAIN_TITLE, head.share(version), 1)
