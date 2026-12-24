# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Reads one JavaScript source file: its @file description and its documented top-level declarations."""
import re

DECL = re.compile(r'^(?:(async\s+)?function\s+(\w+)\s*\((.*?)\)|(?:const|let)\s+(\w+)\s*=\s*(?:async\s*)?(?:\(([^()]*)\)|(\w+))\s*=>)')
VAR = re.compile(r'^(?:const|let)\s+(\w+)')
HANDLERS = re.compile(r'^Object\.assign\((ACT|IN),\s*\{')
MEMBER = re.compile(r'^  (?:(?:async\s+)?(\w+)\s*\((.*?)\)\s*\{|(\w+)\s*:)')


def split_params(text):
    """Names of the parameters in 'a, b = 1, ...rest' (defaults and destructuring are reduced to a name)."""
    out, depth, cur = [], 0, ''
    for ch in text or '':
        depth += ch in '([{'
        depth -= ch in ')]}'
        if ch == ',' and depth == 0:
            out.append(cur)
            cur = ''
        else:
            cur += ch
    out.append(cur)
    return [re.sub(r'^\.\.\.', '', p.split('=')[0].strip()) for p in out if p.strip()]


def doc_text(block):
    """The lines of a JSDoc block without the comment decoration."""
    return [re.sub(r'^\s*/?\*+/?\s?', '', ln).rstrip() for ln in block.split('\n')]


def read_doc(lines, i):
    """JSDoc block starting at line i: (text lines, index of its last line); None when line i does not start one."""
    if not lines[i].startswith('/**'):
        return None
    j = i
    while '*/' not in lines[j]:
        j += 1
    return doc_text('\n'.join(lines[i:j + 1]).replace('/**', '', 1).rsplit('*/', 1)[0]), j


def summary(doc):
    """The description of a JSDoc: its lines before the first @tag, joined."""
    out = []
    for ln in doc or []:
        if ln.startswith('@'):
            break
        out.append(ln.strip())
    return ' '.join(x for x in out if x)


def tags(doc, name):
    """The lines of a JSDoc that start with @name."""
    return [ln for ln in doc or [] if ln.startswith('@' + name)]


def param_names(doc):
    """Names documented by the @param lines of a JSDoc (sub-properties such as opt.max are left out)."""
    out = []
    for ln in tags(doc, 'param'):
        rest, depth = ln[len('@param'):].strip(), 0
        if rest.startswith('{'):
            for k, ch in enumerate(rest):
                depth += (ch == '{') - (ch == '}')
                if depth == 0:
                    rest = rest[k + 1:].strip()
                    break
        name = (rest.split() or [''])[0].strip('[]').split('=')[0]
        if '.' not in name:
            out.append(name)
    return out
