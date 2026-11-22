# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The icon as SVG text: a felt-tip marker (pink cap, cyan body) above five dots in the colours of the interface, on black."""
from .palette import CYAN, ORANGE, PINK, VIOLET, YELLOW

DOTS = [(158, 430, PINK), (226, 441, ORANGE), (294, 441, YELLOW), (362, 430, CYAN), (416, 392, VIOLET)]   # the palette, as the dots of the app
DOT_R = 25


def _defs():
    """Background (black with a faint violet haze) and the two glows."""
    return '''<defs>
  <radialGradient id="bg" cx=".66" cy=".3" r=".95"><stop offset="0" stop-color="#1A0F2E"/><stop offset=".62" stop-color="#050508"/><stop offset="1" stop-color="#000"/></radialGradient>
  <filter id="soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="wide" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="26"/></filter>
</defs>'''


def _marker():
    """The marker, drawn upright (cap on top) and turned by 45 degrees: flat shapes, one highlight on the cap and one on the body."""
    return f'''<g transform="translate(256 236) rotate(45)">
  <g filter="url(#wide)" opacity=".55"><rect x="-52" y="-170" width="104" height="320" rx="30" fill="{CYAN}"/></g>
  <rect x="-54" y="-200" width="108" height="126" rx="34" fill="{PINK}"/>
  <rect x="-54" y="-86" width="108" height="150" fill="{CYAN}"/>
  <rect x="-54" y="-86" width="108" height="22" fill="#000" fill-opacity=".22"/>
  <path d="M-54 64 L54 64 L24 132 Q0 146 -24 132 Z" fill="{CYAN}"/>
  <path d="M-54 64 L54 64 L24 132 Q0 146 -24 132 Z" fill="#000" fill-opacity=".28"/>
  <path d="M-15 132 L15 132 L12 168 Q0 180 -12 168 Z" fill="{PINK}"/>
  <rect x="-33" y="-182" width="11" height="84" rx="5.5" fill="#fff" fill-opacity=".55"/>
  <rect x="-33" y="-50" width="11" height="96" rx="5.5" fill="#fff" fill-opacity=".32"/>
</g>'''


def _dots():
    """The five dots, each with its glow."""
    return ''.join(f'<circle cx="{x}" cy="{y}" r="{DOT_R * 1.15:.1f}" fill="{c}" opacity=".45" filter="url(#soft)"/><circle cx="{x}" cy="{y}" r="{DOT_R}" fill="{c}"/>'
                   for x, y, c in DOTS)


def svg(scale=0.92):
    """The icon as SVG text. `scale` < 1 shrinks the artwork inside the square (the maskable icon keeps it inside the safe zone)."""
    g = f'translate(256 256) scale({scale}) translate(-256 -256)'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
{_defs()}
<rect width="512" height="512" fill="url(#bg)"/>
<g transform="{g}">
  {_marker()}
  {_dots()}
</g>
</svg>
'''
