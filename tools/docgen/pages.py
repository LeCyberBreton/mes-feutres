# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Writes the pages of one folder of the reference: an overview (what the folder is for, its sub-folders and files) and the details of its files."""
import os

from .docs import item_lines
from .paginate import CHROME, PAGE_LINES, atom, pack
from .source import count


def link(src_dir, dst):
    """Relative Markdown link target from a folder of the reference to another path of the reference."""
    return os.path.relpath(dst, src_dir).replace(os.sep, '/')


def crumbs(parts, page_dir):
    """The breadcrumb of a page: Reference › section › folders, each linking to its index."""
    names = ['Reference'] + list(parts)
    out = []
    for k, name in enumerate(names):
        target = os.path.join(*(['reference'] + list(parts[:k]) + ['index.md']))
        out.append('[%s](%s)' % (name, link(page_dir, target)))
    return ' › '.join(out)


def overview_atoms(node, parts, detail_of):
    """The blocks of the overview: what the folder is for, then its sub-folders, then its files (each pointing to the page of its details)."""
    atoms = [atom([node['about'] or '*(no description)*', ''])]
    if node['dirs']:
        atoms.append(atom(['## Sub-folders', '']))
        for d in node['dirs']:
            f, i = count(d)
            atoms.append(atom(['- [`%s/`](%s/index.md) — %s *(%d files, %d items)*' % (d['name'], d['name'], d['about'], f, i)]))
        atoms.append(atom(['']))
    code = [f for f in node['files'] if f['about'] or f['items']]
    if code:
        atoms.append(atom(['## Files', '']))
        for f in code:
            name = '[`%s`](%s)' % (f['name'], detail_of[f['name']]) if f['name'] in detail_of else '`%s`' % f['name']
            atoms.append(atom(['- %s — %s' % (name, f['about'])]))
    plain = [f['name'] for f in node['files'] if not (f['about'] or f['items'])]
    if plain:
        atoms.append(atom(['', 'Data files: ' + ', '.join('`%s`' % n for n in plain)]))
    return atoms


def detail_atoms(node):
    """The blocks of the details: for each file with something to say, its heading and one block per item."""
    atoms = []
    for f in node['files']:
        if not f['items']:
            continue
        atoms.append(atom(['### `%s`' % f['name'], '', f['about'], ''], f['name'], True))
        atoms += [atom(item_lines(it), f['name']) for it in f['items']]
        atoms.append(atom([''], f['name']))
    return atoms


def page_text(parts, page_dir, lines, nav):
    """A whole page: title, breadcrumb, the lines, and the links to the previous and next pages."""
    title = '# ' + ' / '.join(parts)
    foot = ['', ' · '.join(nav)] if nav else []
    text = '\n'.join([title, '', crumbs(parts, page_dir), ''] + lines + foot).rstrip('\n') + '\n'
    assert text.count('\n') <= PAGE_LINES, (parts, text.count('\n'))
    return text


def folder_pages(node, parts):
    """{path in Documentation/: text} for a folder of the reference (the caller recurses into the sub-folders)."""
    page_dir = os.path.join(*(['reference'] + list(parts)))
    details = pack(detail_atoms(node))
    detail_of = {}
    for n, page in enumerate(details, 1):
        for f in node['files']:
            if ('### `%s`' % f['name']) in page and f['name'] not in detail_of:
                detail_of[f['name']] = 'detail-%d.md' % n
    ov = pack(overview_atoms(node, parts, detail_of))
    names = ['index.md' if n == 0 else 'index-%d.md' % (n + 1) for n in range(len(ov))] + ['detail-%d.md' % (n + 1) for n in range(len(details))]
    out = {}
    for k, (name, lines) in enumerate(zip(names, ov + details)):
        nav = (['[← %s](%s)' % (names[k - 1], names[k - 1])] if k else []) + (['[%s →](%s)' % (names[k + 1], names[k + 1])] if k + 1 < len(names) else [])
        out[os.path.join(page_dir, name)] = page_text(parts, page_dir, lines, nav)
    return out
