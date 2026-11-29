# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Lighter JavaScript: the indentation and the trailing spaces of the lines of code are removed. Lines are never
joined (so the rules about line ends keep their meaning) and nothing inside a string, a template, a regular
expression or a comment is touched."""

AFTER = set('(,=:[!&|?{};+-*%<>~^')
WORDS = ('return', 'typeof', 'case', 'in', 'of', 'delete', 'void', 'throw', 'new', 'else', 'do')


def _regex_ok(prev, word):
    """Whether a slash opens a regular expression (rather than a division) after this token."""
    return prev == '' or prev in AFTER or word in WORDS


def kept_newlines(js, blocks=None):
    """The positions of the line ends that must stay as they are: inside a template, or inside a block comment.
    A list given as `blocks` receives the (start, end) of each block comment of the code."""
    keep, stack, i, n, prev, word = set(), [], 0, len(js), '', ''
    while i < n:
        c = js[i]
        if stack and stack[-1][0] == 'tpl':
            if c == '\\':
                i += 2
                continue
            if c == '`':
                stack.pop()
            elif c == '$' and js[i + 1:i + 2] == '{':
                stack.append(['expr', 0])
                i += 1
            elif c == '\n':
                keep.add(i)
            i += 1
            continue
        if c in '\'"':
            i += 1
            while i < n and js[i] != c and js[i] != '\n':
                i += 2 if js[i] == '\\' else 1
            i, prev, word = i + 1, c, ''
        elif c == '`':
            stack.append(['tpl'])
            i, prev, word = i + 1, c, ''
        elif c == '/' and js[i + 1:i + 2] == '/':
            while i < n and js[i] != '\n':
                i += 1
        elif c == '/' and js[i + 1:i + 2] == '*':
            end = js.find('*/', i + 2)
            end = n if end < 0 else end + 2
            keep.update(k for k in range(i, end) if js[k] == '\n')
            if blocks is not None:
                blocks.append((i, end))
            i = end
        elif c == '/' and _regex_ok(prev, word):
            i += 1
            while i < n and js[i] != '\n' and js[i] != '/':
                if js[i] == '\\':
                    i += 1
                elif js[i] == '[':
                    while i < n and js[i] != ']' and js[i] != '\n':
                        i += 2 if js[i] == '\\' else 1
                i += 1
            i, prev, word = i + 1, ')', ''
        else:
            if stack and stack[-1][0] == 'expr':
                if c == '{':
                    stack[-1][1] += 1
                elif c == '}':
                    if stack[-1][1] == 0:
                        stack.pop()
                    else:
                        stack[-1][1] -= 1
            if c.isalnum() or c in '_$':
                word = (word + c) if word and (js[i - 1].isalnum() or js[i - 1] in '_$') else c
            elif not c.isspace():
                word = ''
            if not c.isspace():
                prev = c
            i += 1
    return keep


def compact(js):
    """The JavaScript with the indentation and the trailing spaces of its lines of code removed."""
    keep, out, pos = kept_newlines(js), [], 0
    start_kept = False
    while pos <= len(js):
        end = js.find('\n', pos)
        end = len(js) if end < 0 else end
        line = js[pos:end]
        end_kept = end in keep
        if not start_kept:
            line = line.lstrip(' \t')
        if not end_kept:
            line = line.rstrip(' \t')
        out.append(line)
        start_kept, pos = end_kept, end + 1
    return '\n'.join(out)
