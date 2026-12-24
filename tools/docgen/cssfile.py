# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Reads a CSS file: its @file description and how many rules it holds."""
import re


def parse_css(text):
    """{'about': the @file description, 'items': []}; the rules themselves are not listed (the file name and its comment say what they style)."""
    m = re.search(r'@file\s+(.+?)\s*\*/', text, re.S)
    about = ' '.join(x.strip(' *') for x in m.group(1).split('\n')) if m else ''
    return {'about': about.strip(), 'items': [], 'rules': text.count('{')}
