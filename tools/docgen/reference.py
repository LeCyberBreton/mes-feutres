# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Builds every page of Documentation/reference/ from the sources."""
import os

from buildlib import config

from .pages import folder_pages
from .paginate import atom, pack
from .source import count, read_file, read_folder

SECTIONS = [
    ('js', 'src/js/', 'The JavaScript of the application, by theme'),
    ('css', 'src/css/', 'The style sheets, by theme'),
    ('data', 'src/data/', 'The catalogue of markers and the English dictionary'),
    ('html', 'src/html/', 'The page templates the build fills in'),
    ('tools', 'tools/', 'The build and the maintenance tools (and build.py at the root)'),
    ('tests', 'tests/', 'The unit, structure and end-to-end tests')]


def walk(node, parts):
    """Pages of a folder and of everything below it."""
    pages = folder_pages(node, parts)
    for d in node['dirs']:
        pages.update(walk(d, parts + [d['name']]))
    return pages


def root_page(rows):
    """The first page of the reference: the sections, with what each holds."""
    atoms = [atom(['Every file of the application is described here: what the folder is for, what each file does, and each function with its parameters. '
                   'The pages are generated from the comments of the sources: run `python3 tools/make_docs.py` after changing them.', '', '## Sections', ''])]
    atoms += [atom(['- [%s](%s/index.md) — %s *(%d files, %d items)*' % (name, name, about, f, i)]) for name, about, f, i in rows]
    lines = pack(atoms)[0]
    return '# Reference\n\n[Documentation](../index.md)\n\n' + '\n'.join(lines) + '\n'


def build():
    """{path relative to Documentation/: text} for the whole reference."""
    pages, rows = {}, []
    for name, folder, about in SECTIONS:
        node = read_folder(config.ROOT + folder)
        node['name'] = name
        if name == 'tools':
            node['files'].insert(0, dict(read_file(config.ROOT + 'build.py'), name='build.py (root of the repository)'))
        pages.update(walk(node, [name]))
        f, i = count(node)
        rows.append((name, about, f, i))
    pages[os.path.join('reference', 'index.md')] = root_page(rows)
    return pages
