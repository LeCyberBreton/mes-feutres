# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Parses a Python source file with the ast module: its description and its documented classes and functions."""
import ast


def first_lines(doc):
    """The first paragraph of a docstring as a list of stripped lines (empty when there is no docstring)."""
    out = []
    for ln in (doc or '').strip().split('\n'):
        if not ln.strip():
            break
        out.append(ln.strip())
    return out


def params(node):
    """The parameter names of a function node, without self and cls."""
    a = node.args
    names = [x.arg for x in a.posonlyargs + a.args + a.kwonlyargs] + ([a.vararg.arg] if a.vararg else []) + ([a.kwarg.arg] if a.kwarg else [])
    return [n for n in names if n not in ('self', 'cls')]


def collect(body, prefix=''):
    """Items for the classes and functions of a list of statements; methods are named Class.method."""
    items = []
    for node in body:
        if isinstance(node, ast.ClassDef):
            items.append({'kind': 'class', 'name': prefix + node.name, 'params': [], 'doc': first_lines(ast.get_docstring(node)), 'line': node.lineno})
            items += collect(node.body, node.name + '.')
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            items.append({'kind': 'function', 'name': prefix + node.name, 'params': params(node), 'doc': first_lines(ast.get_docstring(node)), 'line': node.lineno})
    return items


def parse_py(text):
    """{'about': the module docstring (first paragraph), 'items': [...]} in the same shape as the JavaScript parser."""
    tree = ast.parse(text)
    return {'about': ' '.join(first_lines(ast.get_docstring(tree))), 'items': collect(tree.body)}
