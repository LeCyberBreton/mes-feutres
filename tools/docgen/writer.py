# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Writes the generated pages into Documentation/reference/, removes the pages that are no longer generated, or only checks that they are up to date."""
import os

from buildlib import config

DOC = config.ROOT + 'Documentation/'


def existing():
    """Paths (relative to Documentation/) of the Markdown files that are in Documentation/reference/."""
    out = []
    for d, _, names in os.walk(DOC + 'reference'):
        out += [os.path.relpath(os.path.join(d, n), DOC) for n in names if n.endswith('.md')]
    return sorted(out)


def read(path):
    """Text of a page of Documentation/ (path relative to it)."""
    with open(DOC + path, encoding='utf-8') as f:
        return f.read()


def differences(pages):
    """What differs between the generated pages and the disk: 'missing', 'changed' or 'stale' + the path."""
    diff = []
    for path in sorted(pages):
        if not os.path.exists(DOC + path):
            diff.append('missing ' + path)
        elif read(path) != pages[path]:
            diff.append('changed ' + path)
    return diff + ['stale ' + p for p in existing() if p not in pages]


def write(pages):
    """Brings Documentation/reference/ to the generated state; returns how many files were written and removed."""
    todo = differences(pages)
    for line in todo:
        kind, path = line.split(' ', 1)
        if kind == 'stale':
            os.remove(DOC + path)
        else:
            os.makedirs(os.path.dirname(DOC + path), exist_ok=True)
            with open(DOC + path, 'w', encoding='utf-8') as f:
                f.write(pages[path])
    for d, dirs, names in os.walk(DOC + 'reference', topdown=False):          # folders that became empty
        if not dirs and not names:
            os.rmdir(d)
    return sum(1 for x in todo if not x.startswith('stale')), sum(1 for x in todo if x.startswith('stale'))
