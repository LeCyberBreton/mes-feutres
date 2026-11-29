# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The JavaScript sources: one text, comments removed (whole lines, and the block comments after code) and lines unindented, in the order of src/js/index.json."""
import re

from .. import config, tree
from .compact import compact
from .trim import drop_inline_comments

SPDX = re.compile(r'^(?:/\* SPDX-License-Identifier:[^\n]*\*/|/\* Mes feutres — Copyright[^\n]*\*/)\n', re.M)


def strip_comments(text):
    """Removes licence lines, JSDoc blocks, whole-line comments and blank lines (build markers //#... stay)."""
    out, skip = [], False
    for line in SPDX.sub('', text).split('\n'):
        s = line.strip()
        if skip:
            skip = '*/' not in s
            continue
        if s.startswith('/**'):
            skip = '*/' not in s
            continue
        if s.startswith('//') and not s.startswith('//#'):
            continue
        if s.startswith('/*') and s.endswith('*/') and '*/' not in s[:-2]:
            continue
        if s:
            out.append(line)
    return '\n'.join(out) + '\n'


def bundle():
    """All the JavaScript of the application as one text."""
    code = '\n'.join(strip_comments(tree.read(f)) for f in tree.ordered(config.SRC + 'js/', ext='.js'))
    return compact(drop_inline_comments(code))


def version(js):
    """The version number written in the code (APP_VER)."""
    return re.search(r"APP_VER = '([\d.]+)'", js).group(1)
