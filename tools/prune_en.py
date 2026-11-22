# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Remove the dictionary entries the checker reports as unused (after a text was reworded)."""
import json, os, subprocess, sys, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'      # the folder that holds build.py
out = subprocess.run([sys.executable, ROOT + 'tools/check_i18n.py'], capture_output=True, text=True).stdout
d = json.load(open(ROOT + 'en.json', encoding='utf-8'))
gone = []
for line in out.splitlines():
    m = re.match(r"UNUSED EN key (.*)$", line)
    if m:
        k = eval(m.group(1))                      # the checker prints repr(key)
        if k in d: del d[k]; gone.append(k)
json.dump(d, open(ROOT + 'en.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=False)
print('removed', len(gone), gone)
other = [l for l in out.splitlines() if not l.startswith('UNUSED') and not l.startswith('i18n ok')]
if other: print('\n'.join(other)); sys.exit(1)
