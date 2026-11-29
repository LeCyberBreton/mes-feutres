# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The style sheet: all the CSS files in the order of src/css/index.json, comments and needless line ends removed."""
import re

from .. import config, tree


def join_lines(css):
    """The style sheet without the line ends (and the indentation after them) that follow { } ; or a comma."""
    return re.sub(r'(?<=[{};,])\n[ \t]*', '', css)


def bundle():
    """All the CSS of the application as one text (the order of the files is the order of the cascade)."""
    parts = []
    for f in tree.ordered(config.SRC + 'css/', ext='.css'):
        text = re.sub(r'/\*.*?\*/', '', tree.read(f), flags=re.S)
        parts.append(re.sub(r'\n{2,}', '\n', text).strip())
    return join_lines('\n'.join(parts)) + '\n'
