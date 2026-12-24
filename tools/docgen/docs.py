# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Turns the parsed items of a source file into lines of Markdown: a signature, a description, one line per parameter."""
import re

from .jsparse import summary


def split_type(text):
    """(the {type} at the start of the text, the rest); the braces of a type may nest."""
    text, depth = text.strip(), 0
    if not text.startswith('{'):
        return '', text
    for k, ch in enumerate(text):
        depth += (ch == '{') - (ch == '}')
        if depth == 0:
            return text[1:k], text[k + 1:].strip()
    return '', text


def tag_entries(doc, name):
    """[(type, word, description)] of the @name lines of a JSDoc; the lines that follow a tag continue it."""
    found, cur = [], None
    for ln in doc or []:
        if ln.startswith('@'):
            cur = [ln.split()[0][1:], ln[len(ln.split()[0]):].strip()]
            found.append(cur)
        elif cur and ln.strip():
            cur[1] += ' ' + ln.strip()
    out = []
    for tag, text in found:
        if tag == name:
            typ, rest = split_type(text)
            word = re.sub(r'^\[|\]$', '', rest.split()[0]) if rest.split() and name in ('param', 'property') else ''
            rest = rest[len(rest.split()[0]):] if word and rest.split() else rest
            out.append((typ, word.split('=')[0], re.sub(r'^\s*-\s*', '', rest).strip()))
    return out


def returns(doc):
    """The type of the @returns line of a JSDoc ('' when there is none)."""
    got = tag_entries(doc, 'returns') or tag_entries(doc, 'return')
    return got[0][0] if got else ''


def signature(it):
    """The title of an item: name(params) for a function, ACT.name(params) for a handler, name for a constant, the sentence for a test."""
    if it['kind'] == 'test':
        return it['name']
    ps = '(' + ', '.join(it['params']) + ')' if it['kind'] in ('function', 'handler') else ''
    return (it['target'] + '.' if it['kind'] == 'handler' else '') + it['name'] + ps


def item_lines(it):
    """The Markdown lines of one item: its signature with the return type, its description, its parameters."""
    if it['kind'] == 'test':
        return ['- ' + it['name']]
    if it['kind'] == 'type':
        return ['- **`%s`** *(type)* — %s' % (it['name'], summary(it['doc']))] + ['  - `%s` `%s` — %s' % (w, t, d) for t, w, d in tag_entries(it['doc'], 'property')]
    doc, ret = it.get('doc'), returns(it.get('doc'))
    text = summary(doc) if it['kind'] != 'class' and doc and not isinstance(doc, str) else ' '.join(doc or [])
    head = '- **`%s`**' % signature(it) + (' → `%s`' % ret if ret else '') + (' — ' + text if text else '')
    return [head] + ['  - `%s`%s%s' % (w, ' `%s`' % t if t else '', ' — ' + d if d else '') for t, w, d in tag_entries(doc, 'param') if '.' not in w]
