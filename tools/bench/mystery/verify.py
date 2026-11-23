# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Independent check of the files written by `bench.js --out DIR` (not a unit test).

Needs rsvg-convert, qpdf, pdfinfo and pdftoppm on the path, and numpy, Pillow, scipy, lxml.
Usage: python3 tools/bench/mystery/verify.py 'dist/mystery/check_*'
Per folder: the SVG is well formed, qpdf accepts the PDF, no line enters a number box (600 dpi
raster of lines_only.svg), the frame corners are square, SVG and PDF draw the same picture.
"""
import glob
import json
import os
import subprocess
import sys

import numpy as np
from lxml import etree
from PIL import Image
from scipy.ndimage import binary_dilation


def run(cmd):
    """Run a command and return its completed process (text output)."""
    return subprocess.run(cmd, capture_output=True, text=True)


def dark(path):
    """Read a PNG as a boolean array, True where the pixel is dark."""
    return np.asarray(Image.open(path).convert('L')) < 128


def numbers_touched(d, nj, px):
    """Count the number boxes (plus 0.1 mm) crossed by a line in the 600 dpi raster."""
    lines = dark(f'{d}/lines600.png')
    u, bad = nj['o']['digitMm'] / 10, 0
    for n in nj['nums']:
        k, pad = len(n['s']), 0.1
        w, h = (k * 6 + (k - 1)) * u, 10 * u
        x0, x1 = int((n['x'] - pad) * px), int((n['x'] + w + pad) * px) + 1
        y0, y1 = int((n['y'] - pad) * px), int((n['y'] + h + pad) * px) + 1
        bad += bool(lines[y0:y1, x0:x1].any())
    return bad, lines


def corners_square(lines, nj, px):
    """True when the outer corner pixel of the picture frame is inked (mitred corners)."""
    b, hw = nj['box'], nj['o']['stroke'] * 0.4
    pts = [(b['x'] - hw, b['y'] - hw), (b['x'] + b['w'] + hw, b['y'] - hw),
           (b['x'] - hw, b['y'] + b['h'] + hw), (b['x'] + b['w'] + hw, b['y'] + b['h'] + hw)]
    return all(bool(lines[int(y * px), int(x * px)]) for x, y in pts)


def svg_vs_pdf(d, W, box):
    """Pixels drawn by only one of the two files inside the picture, at 150 dpi (1 px slack)."""
    k = 150 / 25.4
    run(['rsvg-convert', '-w', str(round(W * k)), f'{d}/page.svg', '-o', f'{d}/svg150.png'])
    run(['pdftoppm', '-r', '150', '-png', '-singlefile', f'{d}/page.pdf', f'{d}/pdf150'])
    win = (slice(int(box['y'] * k) + 2, int((box['y'] + box['h']) * k) - 2),
           slice(int(box['x'] * k) + 2, int((box['x'] + box['w']) * k) - 2))
    a, c = dark(f'{d}/svg150.png')[win], dark(f'{d}/pdf150.png')[win]
    miss = (a & ~binary_dilation(c)).sum() + (c & ~binary_dilation(a)).sum()
    return int(miss), int(a.sum())


def check(d):
    """Run every check on one output folder and return the results as a dict."""
    svg = open(f'{d}/page.svg', 'rb').read()
    box = etree.fromstring(svg).get('viewBox').split()
    W, px = float(box[2]), 600 / 25.4
    out = {'name': os.path.basename(d), 'svg_kB': round(len(svg) / 1000, 1)}
    q = run(['qpdf', '--check', f'{d}/page.pdf'])
    out['qpdf'] = 'ok' if 'No syntax or stream encoding errors' in q.stdout else q.stdout[-200:]
    out['pdf_kB'] = round(os.path.getsize(f'{d}/page.pdf') / 1000, 1)
    run(['rsvg-convert', '-w', str(round(W * px)), f'{d}/lines_only.svg',
         '-o', f'{d}/lines600.png'])
    nj = json.load(open(f'{d}/numbers.json'))
    bad, lines = numbers_touched(d, nj, px)
    out.update(numbers=len(nj['nums']), touched=bad, square=corners_square(lines, nj, px))
    out['svg_vs_pdf_mismatch_px'], out['ink_px'] = svg_vs_pdf(d, W, nj['box'])
    return out


if __name__ == '__main__':
    for folder in sorted(glob.glob(sys.argv[1])):
        if os.path.isdir(folder):
            print(json.dumps(check(folder)))
