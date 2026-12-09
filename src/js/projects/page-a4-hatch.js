/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The small zones hatched right on the page to colour (mode « Par taille »), on the screen only:
 * a transparent layer laid over the drawing, so the colours of the photo stay a surprise.
 */

/**
 * The place of the drawing on the page, in % of the page: left, top, width, height.
 * @param {Object} r - the result (svg, sol: x, y, mmw, mmh in mm)
 * @returns {number[]|null} null when it cannot be told
 */
function paHatchBox(r) {
  const m = /width="([\d.]+)mm" height="([\d.]+)mm"/.exec(String(r && r.svg || '').slice(0, 400)), s = r && r.sol;
  if (!m || !s || !(s.mmw > 0)) return null;
  const W = +m[1], H = +m[2];
  return [s.x / W * 100, s.y / H * 100, s.mmw / W * 100, s.mmh / H * 100];
}

/**
 * The hatching layer over the page while the markers are shared out ("" otherwise).
 * @param {Object} p - the props of the sheet
 * @returns {string} HTML
 */
function paHatchHTML(p) {
  const sz = p.res && p.res.sz, b = paHatchBox(p.res);
  if (!sz || !b || !paNeedSplit(p)) return '';
  const pos = [dynPct('l', 'left', b[0]), dynPct('t', 'top', b[1]), dynPct('w', 'width', b[2]), dynPct('h', 'height', b[3])].join(' ');
  return `<canvas class="pa-hatch ${pos}" width="${sz.w}" height="${sz.h}" role="img" aria-label="${esc(T('Petites zones hachurées sur le dessin'))}"></canvas>`;
}

/**
 * The colour of the hatching: the action colour of the theme, as [r, g, b].
 * @param {Element} cv - the canvas (its CSS colour is the theme's)
 * @returns {number[]}
 */
function paHatchRgb(cv) {
  const m = /(\d+)\D+(\d+)\D+(\d+)/.exec(getComputedStyle(cv).color || '');
  return m ? [+m[1], +m[2], +m[3]] : [214, 51, 132];
}

/**
 * Draws the hatching: every pixel of a small zone is tinted, and one stripe out of three is strong.
 * @param {Object} L - the layer of the sheet
 */
function paHatchDraw(L) {
  const p = L.props, cv = $('.pa-hatch', L.el), sz = p.res && p.res.sz; if (!cv || !sz) return;
  const img = new ImageData(sz.w, sz.h), d = img.data, c = paHatchRgb(cv);
  for (let y = 0, i = 0; y < sz.h; y++) {
    for (let x = 0; x < sz.w; x++, i++) {
      if (!(sz.mm2[i] < p.th)) continue;
      const j = i * 4, a = (x + y) % 6 < 2 ? 220 : 90;
      d[j] = c[0]; d[j + 1] = c[1]; d[j + 2] = c[2]; d[j + 3] = a;
    }
  }
  cv.getContext('2d').putImageData(img, 0, 0);
}
