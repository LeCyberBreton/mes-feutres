# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Reads the @typedef blocks of a JavaScript file: the shapes of the data the functions exchange."""
from .jsparse import read_doc


def typedef_items(text):
    """One item of kind 'type' per @typedef block (name, description, @property lines in 'doc')."""
    lines, items, i = text.split('\n'), [], 0
    while i < len(lines):
        d = read_doc(lines, i)
        if not d:
            i += 1
            continue
        doc, i = d[0], d[1] + 1
        td = [x for x in doc if x.startswith('@typedef')]
        if td:
            items.append({'kind': 'type', 'name': td[0].split()[-1], 'params': [], 'doc': doc, 'line': i})
    return items
