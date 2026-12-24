# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Draws the app icons: assets/icon.svg and the PNG sizes (python3 tools/make_icons.py)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from artwork.raster import write_icons          # noqa: E402  (the path above must be set first)

if __name__ == '__main__':
    write_icons()
