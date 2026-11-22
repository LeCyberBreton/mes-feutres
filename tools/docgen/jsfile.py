# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Parses a JavaScript source file into its description and its top-level declarations (with their JSDoc, when there is one)."""
import re

from .jsparse import DECL, HANDLERS, MEMBER, VAR, read_doc, split_params, summary

ONE_LINE = re.compile(r'^  /\*\*(.*?)\*/\s*$')


def function_item(m, line, doc):
    """An item for a function declaration or an arrow function stored in a constant."""
    name = m.group(2) or m.group(4)
    params = m.group(3) if m.group(2) else (m.group(5) if m.group(5) is not None else m.group(6))
    return {'kind': 'function', 'name': name, 'params': split_params(params), 'doc': doc, 'line': line}


def handler_items(lines, i, target):
    """The members of Object.assign(ACT|IN, {...}) that start at line i: one item per handler, with its one-line JSDoc."""
    items, j = [], i + 1
    while j < len(lines) and not lines[j].startswith('}'):
        m = MEMBER.match(lines[j])
        if m:
            prev = ONE_LINE.match(lines[j - 1]) if j > 0 else None
            items.append({'kind': 'handler', 'name': m.group(1) or m.group(3), 'params': split_params(m.group(2)), 'target': target,
                          'doc': [prev.group(1).strip()] if prev else None, 'line': j + 1})
        j += 1
    return items, j


def parse(text):
    """{'about': the @file description, 'items': [...]}; an item is {kind, name, params, doc, line}, doc being None when undocumented."""
    lines, about, items, last, i = text.split('\n'), '', [], None, 0
    while i < len(lines):
        d = read_doc(lines, i)
        if d:
            doc, last, i = d[0], (d[0], d[1]), d[1] + 1
            if any(x.startswith('@file') for x in doc):
                about = summary([x.replace('@file', '', 1).strip() for x in doc])
            continue
        doc = last[0] if last and last[1] == i - 1 else None
        m, v, h = DECL.match(lines[i]), VAR.match(lines[i]), HANDLERS.match(lines[i])
        if m:
            items.append(function_item(m, i + 1, doc))
        elif h:
            found, i = handler_items(lines, i, h.group(1))
            items += found
        elif v:
            items.append({'kind': 'const', 'name': v.group(1), 'params': [], 'doc': doc, 'line': i + 1})
        i += 1
    return {'about': about, 'items': items}
