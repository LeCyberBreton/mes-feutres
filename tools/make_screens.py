# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Shoots the screenshots of docs/img with invented data (python3 tools/make_screens.py [fr|en] [home set marker find cart project a4 warp solution]); needs Playwright, Chromium and Pillow."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from artwork.screens import run                 # noqa: E402  (the path above must be set first)

if __name__ == '__main__':
    args = sys.argv[1:]
    langs = tuple(a for a in args if a in ('fr', 'en')) or ('fr', 'en')
    run(langs, set(a for a in args if a not in ('fr', 'en')) or None)
