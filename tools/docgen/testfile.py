# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Reads a test file: the description of the file and the sentence of every test."""
import re

from .pyfile import parse_py

TITLE = re.compile(r"^test\((['\"`])(.*)\1\s*,", re.M)
FILE = re.compile(r'@file\s+(.+?)(?:\n \*/|\n \*\s*\n)', re.S)


def parse_js_test(text):
    """{'about': the @file description, 'items': one 'test' item per test('...') of a node:test file}."""
    m = FILE.search(text)
    about = ' '.join(x.strip(' *') for x in m.group(1).split('\n')).strip() if m else ''
    return {'about': about, 'items': [{'kind': 'test', 'name': t.group(2), 'params': [], 'doc': [], 'line': 0} for t in TITLE.finditer(text)]}


def parse_py_test(text):
    """The same for a unittest file: every test_ method, with its docstring as the sentence."""
    data = parse_py(text)
    data['items'] = [dict(it, kind='test', name=(it['doc'] or [it['name']])[0]) for it in data['items'] if '.test_' in it['name']]
    return data
