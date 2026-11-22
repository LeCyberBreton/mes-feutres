# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Preview image: the whole picture (1200x630), written to assets/preview.png."""
import os

from PIL import Image

from buildlib import config
from .preview_colours import pick_rows
from .preview_dots import H, W, draw_dots, draw_halos
from .preview_text import draw_captions, draw_icon, draw_title


def build():
    """Draws the preview image on pure black ("Néon" theme) and returns it, reduced to 256 colours."""
    rows = pick_rows()
    im = draw_halos(Image.new('RGB', (W, H), (0, 0, 0)), rows)
    im = draw_captions(draw_title(draw_dots(im, rows)))          # the order of the layers matters (the glow of the title is under the captions)
    im = draw_icon(im)
    out = im.resize((1200, 630), Image.LANCZOS)
    return out.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)


def write_preview():
    """Writes assets/preview.png."""
    os.makedirs(config.ASSETS, exist_ok=True)
    out = build()
    out.save(config.ASSETS + 'preview.png', optimize=True)
    print('preview', os.path.getsize(config.ASSETS + 'preview.png'), 'bytes', out.size)
