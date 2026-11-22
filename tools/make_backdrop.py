# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Draws the line-art backdrops of the themes: src/css/theme/backdrop.css (python3 tools/make_backdrop.py)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from artwork.backdrop import write          # noqa: E402  (the path above must be set first)

if __name__ == '__main__':
    print(write())
