# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Cuts a list of Markdown blocks into pages of at most PAGE_LINES lines, without ever splitting a block."""

PAGE_LINES = 100
CHROME = 8                    # lines a page keeps for its title, its breadcrumb and its links to the other pages


def atom(lines, file=None, head=False):
    """A block of lines that stays together; `file` names the source file it belongs to, `head` marks the heading of that file."""
    return {'lines': lines, 'file': file, 'head': head}


def pack(atoms, capacity=PAGE_LINES - CHROME):
    """Fills pages in order; a file that goes on over a page break starts the next page with « (continued) »."""
    pages, cur = [], []
    for a in atoms:
        if len(a['lines']) > capacity - 2:
            raise ValueError('a block of %d lines does not fit a page: %s' % (len(a['lines']), a['lines'][0]))
        if cur and len(cur) + len(a['lines']) > capacity:
            pages.append(cur)
            cur = ['### `%s` (continued)' % a['file'], ''] if a['file'] and not a['head'] else []
        cur += a['lines']
    return pages + ([cur] if cur or not pages else [])
