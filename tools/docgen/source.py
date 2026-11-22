# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Walks a folder of the repository through its index.json files and parses every file into {about, items}."""
import json
import os

from .cssfile import parse_css
from .jsfile import parse
from .jstypes import typedef_items
from .pyfile import parse_py
from .testfile import parse_js_test, parse_py_test


def parser_for(path):
    """The parser that suits a file, or None for files that are not code (JSON data, HTML templates, images)."""
    name = os.path.basename(path)
    if name.endswith('.test.js'):
        return parse_js_test
    if name.endswith('.js'):
        return parse
    if name.endswith('.css'):
        return parse_css
    if name.endswith('.py'):
        return parse_py_test if name.startswith('test_') else parse_py
    return None


def read_file(path):
    """{'name', 'about', 'items'} of one file; a file without a parser has an empty description."""
    with open(path, encoding='utf-8') as f:
        text = f.read()
    parse_it = parser_for(path)
    data = parse_it(text) if parse_it else {'about': '', 'items': []}
    if parse_it is parse:
        data['items'] += typedef_items(text)
    return dict(data, name=os.path.basename(path))


def read_folder(path):
    """{'name', 'about', 'files': [...], 'dirs': [...]} for a folder, in the order of its index.json (without it: alphabetical)."""
    index = os.path.join(path, 'index.json')
    meta = {'about': '', 'order': sorted(os.listdir(path))}
    if os.path.exists(index):
        with open(index, encoding='utf-8') as f:
            meta = json.load(f)
    node = {'name': os.path.basename(path.rstrip('/')), 'about': meta.get('about', ''), 'files': [], 'dirs': []}
    for entry in meta['order']:
        full = os.path.join(path, entry)
        if entry.endswith('/'):
            node['dirs'].append(read_folder(full))
        elif entry.endswith(('.js', '.css', '.py')) or entry.endswith('.html'):
            node['files'].append(read_file(full))
        elif entry.endswith('.json'):
            node['files'].append({'name': entry, 'about': '', 'items': []})
    return node


def count(node):
    """(files, items) in a folder and everything below it."""
    files, items = len(node['files']), sum(len(f['items']) for f in node['files'])
    for d in node['dirs']:
        a, b = count(d)
        files, items = files + a, items + b
    return files, items
