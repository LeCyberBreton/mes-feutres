# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Reading a folder tree through its index.json files (the order of the files is the order of the build)."""
import json


def read(path):
    """Text of a file (UTF-8)."""
    with open(path, encoding='utf-8') as f:
        return f.read()


def write(path, text, mode='w'):
    """Writes a text (UTF-8) or bytes (mode 'wb') to a file."""
    with open(path, mode, **({} if 'b' in mode else {'encoding': 'utf-8'})) as f:
        f.write(text)


def ordered(root, folder='', ext=None):
    """Paths of the files below root/folder, in the order of the index.json files (folders are entered in place)."""
    index = json.loads(read(root + folder + 'index.json'))
    for entry in index['order']:
        if entry.endswith('/'):
            yield from ordered(root, folder + entry, ext)
        elif ext is None or entry.endswith(ext):
            yield root + folder + entry
