# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Static consistency checks of the FR -> EN dictionary (python3 tools/check_i18n.py).

Every T('French sentence') of the JavaScript needs an English entry, every entry needs a user (code or catalogue),
and the {0} {1} placeholders must be the same in both languages.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from buildlib import config, tree             # noqa: E402  (the path above must be set first)
from buildlib.sources import data, js         # noqa: E402

CALL = re.compile(r"\bT\('((?:[^'\\\n]|\\.)*)'")
EXTRA_DYNAMIC = ['Mes feutres', 'échec']     # the last one: stored as stat.msg, translated when displayed
# Texts that read the same in both languages (series names printed on the packs).
NOT_IN_DICTIONARY = ('Standard · BG',
                     "Bluish Green S · G13–G24",
                     "Grayish Green S · G25–G36",
                     "Pine & Sea Teal · G54–G61, L40–L43",
                     "Marine Blue Series · L01–L12",
                     "Grayish Cyan Series · L13–L24",
                     "Purple Lotus S · 201–212",
                     "Twilight Lilac S · Z17–Z28",
                     "Peach Pink Series · P01–P12",
                     "Autumn Forest Brown · F38–F49",
                     "Brown Serie · F01–F12")


def unescape(s):
    """Removes the backslashes of a JavaScript string literal."""
    return re.sub(r'\\(.)', r'\1', s)


def used_keys():
    """{French sentence: [files]} for every T('...') call of the JavaScript sources (comments excluded)."""
    used = {}
    for f in tree.ordered(config.SRC + 'js/', ext='.js'):
        for m in CALL.finditer(js.strip_comments(tree.read(f))):
            used.setdefault(unescape(m.group(1)), []).append(os.path.relpath(f, config.SRC))
    return used


def dynamic_keys():
    """Texts looked up without a literal T('...') call: catalogue names, tags and sources, the page title, a few messages."""
    keys = set([config.PUB_TITLE] + EXTRA_DYNAMIC)
    for p in json.loads(data.catalog())['products']:
        keys.add(p['name'])
        for s in p['sets']:
            keys.update(s[k] for k in ('name', 'tag', 'src') if s.get(k))
    return keys


def problems(en, used, dyn):
    """List of error messages: missing, unused, empty or placeholder-mismatching entries."""
    errs = ['MISSING EN for %r (%s)' % (k, ','.join(sorted(set(v)))) for k, v in used.items() if k not in en]
    errs += ['MISSING EN for catalogue/dynamic %r' % k for k in dyn if k not in en and k not in NOT_IN_DICTIONARY]
    ph = lambda s: sorted(re.findall(r'\{\d+\}', s))
    for k, v in en.items():
        if k not in used and k not in dyn:
            errs.append('UNUSED EN key %r' % k)
        if ph(k) != ph(v):
            errs.append('PLACEHOLDER mismatch %r -> %r' % (k, v))
        if v.strip() == '':
            errs.append('EMPTY EN for %r' % k)
    return errs


def main():
    """Prints the problems (exit code 1) or a one-line summary."""
    en, used, dyn = data.english(), used_keys(), dynamic_keys()
    errs = problems(en, used, dyn)
    if errs:
        print('\n'.join(errs))
        sys.exit(1)
    print('i18n ok: %d keys used, %d dictionary entries' % (len(used), len(en)))


if __name__ == '__main__':
    main()
