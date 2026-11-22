# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Shared by the structure tests: paths and a walk over the files of the repository."""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
sys.path.insert(0, ROOT + 'tools')

SKIP_DIRS = {'__pycache__', 'node_modules', '.git', 'dist'}
CODE_DIRS = ('src', 'tools', 'tests')                    # folders whose files follow every rule
TEXT_EXT = ('.js', '.css', '.py', '.json', '.md', '.html', '.txt')


def walk(folders, exts=TEXT_EXT):
    """Relative paths of the files with one of the extensions below the given folders (or the single files given)."""
    out = []
    for f in folders:
        if os.path.isfile(ROOT + f):
            out.append(f)
            continue
        for d, dirs, names in os.walk(ROOT + f):
            dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS)
            out += [os.path.relpath(os.path.join(d, n), ROOT) for n in sorted(names) if n.endswith(exts)]
    return out


def read(rel):
    """Text of a file of the repository, by relative path."""
    with open(ROOT + rel, encoding='utf-8') as f:
        return f.read()


def line_count(rel):
    """Number of lines of a file (a last line without newline counts)."""
    text = read(rel)
    return text.count('\n') + (0 if text.endswith('\n') or not text else 1)
