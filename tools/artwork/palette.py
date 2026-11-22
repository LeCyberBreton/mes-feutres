# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Colours and fonts shared by the artwork generators (the colours of the interface, "Néon" theme)."""
import os

PINK, ORANGE, YELLOW, CYAN, VIOLET = '#FF2E93', '#FF6B3D', '#FFE23B', '#19E3FF', '#B77DFF'
DOT_COLOURS = [PINK, ORANGE, YELLOW, '#A6FF3B', '#19FFB0', CYAN, '#4D7CFF', VIOLET, '#FF4FD8']      # the nine dots of the icon, row by row

INK = (245, 245, 249)           # text on black
MUTE = (157, 157, 173)          # secondary text
BADGE = (25, 227, 255)          # count badge of the dots (cyan)
DARK = (7, 7, 10)               # text on a light dot

FONT_DIR = '/usr/share/fonts/truetype/google-fonts/'


def font_path(name):
    """Full path of a font file; stops with a clear message when the font is not installed."""
    path = FONT_DIR + name
    if not os.path.exists(path):
        raise SystemExit('font not found: ' + path)
    return path
