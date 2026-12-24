# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The JavaScript sources: one text, comments removed (whole lines, and the block comments after code) and lines unindented, in the order of src/js/index.json."""
import re

from .. import config, tree
from .compact import compact
from .trim import drop_inline_comments

SPDX = re.compile(r'^(?:/\* SPDX-License-Identifier:[^\n]*\*/|/\* Mes feutres — Copyright[^\n]*\*/)\n', re.M)


def strip_comments(text):
    """Removes licence lines, JSDoc blocks, whole-line comments and blank lines."""
    out, skip = [], False
    for line in SPDX.sub('', text).split('\n'):
        s = line.strip()
        if skip:
            skip = '*/' not in s
            continue
        if s.startswith('/**'):
            skip = '*/' not in s
            continue
        if s.startswith('//'):
            continue
        if s.startswith('/*') and s.endswith('*/') and '*/' not in s[:-2]:
            continue
        if s:
            out.append(line)
    return '\n'.join(out) + '\n'


def bundle(keep=lambda path: True):
    """The JavaScript of the application as one text (keep: which files, by their path below src/js/; all of them by default)."""
    root = config.SRC + 'js/'
    code = '\n'.join(strip_comments(tree.read(f)) for f in tree.ordered(root, ext='.js') if keep(f[len(root):]))
    return compact(drop_inline_comments(code))


def english_help(path):
    """Whether a file of src/js/ belongs to the English guide."""
    return path.startswith(config.EN_HELP)


def french_help(path):
    """Whether a file of src/js/ belongs to the French guide."""
    return path.startswith(config.FR_HELP)


def tour_steps(path):
    """Whether a file of src/js/ belongs to the steps of the guided tours."""
    return path.startswith(config.TOUR_STEPS)


def face_code(path):
    """Whether a file of src/js/ belongs to the « Visages » mode."""
    return path.startswith(config.FACE_CODE)


def film_code(path):
    """Whether a file of src/js/ belongs to the video of a page."""
    return path.startswith(config.FILM_CODE)


def version(js):
    """The version number written in the code (APP_VER)."""
    return re.search(r"APP_VER = '([\d.]+)'", js).group(1)
