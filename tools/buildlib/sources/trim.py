# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Lighter JavaScript: the block comments written after code on a line are removed (build markers stay)."""
import re

from .compact import kept_newlines

MARKER = re.compile(r'/\*[A-Z]+\*/')


def drop_inline_comments(js):
    """The JavaScript without the one-line block comments that follow code. Strings, templates and regular expressions
    are not touched; a comment which starts its line, or runs over several lines, stays; no line is added or removed."""
    blocks = []
    kept_newlines(js, blocks)
    for start, end in reversed(blocks):
        comment, left, right = js[start:end], js[:start].rstrip(' \t'), js[end:]
        if '\n' in comment or MARKER.fullmatch(comment) or not left or left.endswith('\n'):
            continue
        js = left + right if right[:1] in ('', '\n') else left + ' ' + right.lstrip(' \t')
    return js
