# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The icon as SVG text: a grid of glowing dots in the colours of the interface, on black, and a felt-tip drawing pen whose nib touches the middle dot."""
from .palette import CYAN, DOT_COLOURS, PINK

CENTRE, PITCH, RADIUS = 224, 106, 41       # the grid of 3 x 3 dots: centre of the middle dot, distance between two dots, size of a dot
GAP = 8                                    # the last dot (bottom right) is the place of the pen
PEN_TIP, PEN_LENGTH, PEN_WIDTH = 250, 236, 36


def _defs():
    """Background (black with a faint violet haze) and the two glows."""
    return '''<defs>
  <radialGradient id="bg" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#150C26"/><stop offset=".7" stop-color="#040407"/><stop offset="1" stop-color="#000"/></radialGradient>
  <filter id="soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="wide" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>'''


def _dot(x, y, colour):
    """One dot: its glow, its disc, a lighter core and a small shine, like a lit cap."""
    r, sx, sy = RADIUS, x - RADIUS * .32, y - RADIUS * .46
    return (f'<circle cx="{x}" cy="{y}" r="{r * 1.18:.1f}" fill="{colour}" opacity=".5" filter="url(#soft)"/><circle cx="{x}" cy="{y}" r="{r}" fill="{colour}"/>'
            f'<circle cx="{x}" cy="{y}" r="{r * .8:.1f}" fill="#fff" fill-opacity=".1"/>'
            f'<ellipse cx="{sx:.1f}" cy="{sy:.1f}" rx="{r * .22:.1f}" ry="{r * .15:.1f}" fill="#fff" fill-opacity=".62" transform="rotate(-25 {sx:.1f} {sy:.1f})"/>')


def _dots():
    """The dots of the grid, row by row, except the one the pen stands in."""
    return ''.join(_dot(CENTRE + (i % 3 - 1) * PITCH, CENTRE + (i // 3 - 1) * PITCH, c) for i, c in enumerate(DOT_COLOURS) if i != GAP)


def _pen():
    """The felt-tip pen drawn upright, tip at the origin, then turned so that the nib points to the upper left: ink nib, white cone, cyan body, pink cap."""
    w, h, length = PEN_WIDTH, PEN_WIDTH / 2, PEN_LENGTH
    nib, cone, cap = 26, 46, length - 50
    ink = DOT_COLOURS[4]                                               # the nib wears the colour of the dot it touches
    return f'''<g transform="translate({PEN_TIP} {PEN_TIP}) rotate(135)">
  <g filter="url(#wide)" opacity=".55"><rect x="{-h}" y="{-length}" width="{w}" height="{length}" rx="{h}" fill="{CYAN}"/></g>
  <path d="M0 2 Q{-h * .3:.1f} {-nib * .35:.1f} {-h * .3:.1f} {-nib} L{h * .3:.1f} {-nib} Q{h * .3:.1f} {-nib * .35:.1f} 0 2 Z" fill="{ink}"/>
  <path d="M{-h * .3:.1f} {-nib} L{h * .3:.1f} {-nib} L{h * .84:.1f} {-nib - cone} L{-h * .84:.1f} {-nib - cone} Z" fill="#EEF0FA"/>
  <path d="M{h * .05:.1f} {-nib} L{h * .3:.1f} {-nib} L{h * .84:.1f} {-nib - cone} L{h * .4:.1f} {-nib - cone} Z" fill="#000" fill-opacity=".14"/>
  <rect x="{-h}" y="{-cap}" width="{w}" height="{cap - nib - cone}" fill="{CYAN}"/>
  <rect x="{-h}" y="{-nib - cone}" width="{w}" height="12" fill="#000" fill-opacity=".26"/>
  <rect x="{h * .3:.1f}" y="{-cap}" width="{h * .7:.1f}" height="{cap - nib - cone}" fill="#000" fill-opacity=".14"/>
  <path d="M{-h} {-cap} L{h} {-cap} L{h} {h - length} Q{h} {-length} 0 {-length} Q{-h} {-length} {-h} {h - length} Z" fill="{PINK}"/>
  <rect x="{h - 11}" y="{16 - length}" width="6" height="{length - cap - 8}" rx="3" fill="#fff" fill-opacity=".38"/>
  <rect x="{-h + 7}" y="{-cap + 10}" width="7" height="{cap - nib - cone - 22}" rx="3.5" fill="#fff" fill-opacity=".45"/>
  <rect x="{-h + 7}" y="{14 - length}" width="7" height="{length - cap - 24}" rx="3.5" fill="#fff" fill-opacity=".48"/>
</g>'''


def svg(scale=0.92):
    """The icon as SVG text. `scale` < 1 shrinks the artwork inside the square (the maskable icon keeps it inside the safe zone)."""
    g = f'translate(256 256) scale({scale}) translate(-256 -256)'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
{_defs()}
<rect width="512" height="512" fill="url(#bg)"/>
<g transform="{g}">
  {_dots()}
  {_pen()}
</g>
</svg>
'''
