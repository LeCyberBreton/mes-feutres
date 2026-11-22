# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Removes the dictionary entries no code uses any more, after a text was reworded (python3 tools/prune_en.py)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import check_i18n                              # noqa: E402  (the path above must be set first)
from buildlib import config, tree              # noqa: E402
from buildlib.sources import data              # noqa: E402


def prune():
    """Rewrites each file of src/data/i18n/en/ without its unused entries; returns the removed keys."""
    used, dyn = check_i18n.used_keys(), check_i18n.dynamic_keys()
    gone = []
    for f in tree.ordered(config.SRC + 'data/i18n/en/', ext='.json'):
        entries = json.loads(tree.read(f))
        keep = {k: v for k, v in entries.items() if k in used or k in dyn}
        if len(keep) != len(entries):
            gone += [k for k in entries if k not in keep]
            tree.write(f, json.dumps(keep, ensure_ascii=False, indent=2) + '\n')
    return gone


def main():
    """Prunes, then reports any other problem of the dictionary (exit code 1)."""
    gone = prune()
    print('removed', len(gone), gone)
    others = [e for e in check_i18n.problems(data.english(), check_i18n.used_keys(), check_i18n.dynamic_keys()) if not e.startswith('UNUSED')]
    if others:
        print('\n'.join(others))
        sys.exit(1)


if __name__ == '__main__':
    main()
