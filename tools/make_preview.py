# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Draws the link-preview image: assets/preview.png, 1200x630 (python3 tools/make_preview.py)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from artwork.preview import write_preview       # noqa: E402  (the path above must be set first)

if __name__ == '__main__':
    write_preview()
