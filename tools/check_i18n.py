# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Static consistency checks for the FR->EN dictionary."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'      # the folder that holds build.py
EN = json.load(open(ROOT + 'en.json', encoding='utf-8'))
srcs = {f: open(ROOT + f, encoding='utf-8').read() for f in ('src/ui.js', 'src/core.js', 'src/i18n.js', 'src/proj.js', 'src/tour.js', 'src/boot.js', 'src/palette.js')}
CALL = re.compile(r"\bT\('((?:[^'\\\n]|\\.)*)'")
unesc = lambda s: re.sub(r'\\(.)', r'\1', s)
used = {}
for f, s in srcs.items():
    for m in CALL.finditer(s):
        used.setdefault(unesc(m.group(1)), []).append(f)
# dynamic keys: catalogue strings and the page title
cat = json.load(open(ROOT + 'catalog.json', encoding='utf-8'))
PUB_TITLE = re.search(r"PUB_TITLE = '([^']+)'", open(ROOT + 'build.py', encoding='utf-8').read()).group(1)        # the title of the public page (single source: build.py)
dyn = set([PUB_TITLE, 'Mes feutres', 'espace plein', 'accès refusé', 'échec'])   # last three: stored as stat.msg, translated when displayed
for p in cat['products']:
    dyn.add(p['name'])
    for s in p['sets']:
        for k in ('name', 'tag', 'src'):
            if s.get(k): dyn.add(s[k])
errs = []
for k in used:
    if k not in EN: errs.append('MISSING EN for %r (%s)' % (k, ','.join(sorted(set(used[k])))))
for k in dyn:
    if k not in EN and k not in ('Standard · BG',): errs.append('MISSING EN for catalogue/dynamic %r' % k)
for k, v in EN.items():
    if k not in used and k not in dyn: errs.append('UNUSED EN key %r' % k)
    ph = lambda s: sorted(re.findall(r'\{\d+\}', s))
    if ph(k) != ph(v): errs.append('PLACEHOLDER mismatch %r -> %r' % (k, v))
    if v.strip() == '' : errs.append('EMPTY EN for %r' % k)
if errs:
    print('\n'.join(errs)); sys.exit(1)
print('i18n ok: %d keys used, %d dictionary entries' % (len(used), len(EN)))
