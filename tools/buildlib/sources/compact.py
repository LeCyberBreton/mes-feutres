# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Lighter JavaScript: the indentation and the trailing spaces of the lines of code are removed, and so are the
line ends that follow { ; or a comma (they never mean anything there; the others stay). Nothing inside a string, a template, a regular
expression or a comment is touched."""

AFTER = set('(,=:[!&|?{};+-*%<>~^')
WORDS = ('return', 'typeof', 'case', 'in', 'of', 'delete', 'void', 'throw', 'new', 'else', 'do')


def _regex_ok(prev, word):
    """Whether a slash opens a regular expression (rather than a division) after this token."""
    return prev == '' or prev in AFTER or word in WORDS


def kept_newlines(js, blocks=None, notes=None):
    """The positions of the line ends that must stay as they are: inside a template, or inside a block comment.
    A list given as `blocks` receives the (start, end) of each block comment of the code,
    and a set given as `notes` the line ends that close a // comment."""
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
            if notes is not None:
                notes.add(i)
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
    """The JavaScript with the indentation and the trailing spaces of its lines of code removed, and joined after { ; and
    commas, except before a closing brace (the page looks for the end of its own functions there) or a comment."""
    notes = set()
    keep, out, pos, start_kept = kept_newlines(js, notes=notes), [], 0, False
    while pos <= len(js):
        end = js.find('\n', pos) % (len(js) + 1)
        line = js[pos:end]
        end_kept = end in keep
        line = line if start_kept else line.lstrip(' \t')
        line = line if end_kept else line.rstrip(' \t')
        after = js[end + 1:end + 200].lstrip(' \t')[:1]
        join = line[-1:] in ('{', ';', ',') and not end_kept and end not in notes and after not in ('', '\n', '}', '/')
        out.append(line if join or end == len(js) else line + '\n')
        start_kept, pos = end_kept, end + 1
    return ''.join(out)
