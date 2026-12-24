/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: draws a colour chart as a camera would see it, in linear light: swatches on paper, printing, table, light and shadow.
 */
'use strict';
const { srgbToLin, rgbOf } = require('../../tests/unit/synth');
const { pageQuad, homography } = require('./geometry');
const { onDigit } = require('./glyphs');

const TABLE = [0.3, 0.2, 0.12], LINE = [0.62, 0.7, 0.85];
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * The light that reaches a pixel, per colour channel: the colour of the lamp, a fall-off across the picture, a vignette, a soft shadow, and the glare added on top.
 * @param {Object} L - cast: [r, g, b]; shade (0..1, darker to the right); vignette (0..1); shadow {k, ang, at, soft}; glare {k, x, y, s}
 * @param {number} x - pixel column
 * @param {number} y - pixel row
 * @param {number} w - picture width
 * @param {number} h - picture height
 * @returns {{k: number[], add: number}} multiplier of each channel, and the white added by the glare
 */
function lightAt(L, x, y, w, h) {
  const cast = L.cast || [1, 1, 1], r2 = ((x - w / 2) ** 2 + (y - h / 2) ** 2) / ((w / 2) ** 2 + (h / 2) ** 2);
  let k = 1 - (L.shade || 0) * (x / w) - (L.vignette || 0) * r2, add = 0;
  if (L.shadow) { const s = L.shadow; k *= 1 - s.k * smooth(s.at * w - s.soft, s.at * w + s.soft, x * Math.cos(s.ang) + y * Math.sin(s.ang)); }
  if (L.glare) { const g = L.glare; add = g.k * Math.exp(-((x - g.x * w) ** 2 + (y - g.y * h) ** 2) / (2 * g.s * g.s)); }
  return { k: cast.map(c => c * k), add };
}

/**
 * Draws the page into three planes of linear light. The swatch reflects its colour times the paper's; printed lines, a frame, digits and a dark gutter are optional.
 * @param {Object} o - w, h; pw, ph (page size, in page units); paper [r, g, b] sRGB; sw [{x, y, r, hex, n}] in page units; geo (see pageQuad); light (see lightAt); print {lines, frame, digits, spine}; table: 'dark' | 'light'
 * @returns {{R: Float32Array, G: Float32Array, B: Float32Array}}
 */
function renderPage(o) {
  const { w, h, pw, ph, sw, light = {}, print = {} } = o, { back } = homography(pageQuad(w, h, o.geo || {})), pa = (o.paper || [246, 244, 238]).map(srgbToLin);
  const ink = sw.map(s => rgbOf(s.hex).map(srgbToLin)), P = [new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h)], tb = o.table === 'light' ? [0.55, 0.48, 0.38] : TABLE;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [s, t] = back(x + 0.5, y + 0.5), [s2, t2] = back(x + 1.5, y + 0.5), pp = Math.hypot((s2 - s) * pw, (t2 - t) * ph), u = s * pw, v = t * ph, i = y * w + x, L = lightAt(light, x, y, w, h);
    const page = s >= 0 && s <= 1 && t >= 0 && t <= 1;
    let refl = page ? pa.slice() : tb.map(c => c * (1 + 0.12 * Math.sin(y * 0.12 + 3 * Math.sin(x * 0.02))));
    if (page && print.lines && v % print.lines < 2.2) refl = refl.map((c, j) => c * LINE[j]);
    if (page && print.spine) { const g = (s - 0.5) / 0.03, f = (s - 0.5) / 0.14; L.k = L.k.map(c => c * (1 - 0.7 * print.spine * Math.exp(-g * g) - 0.25 * print.spine * Math.exp(-f * f))); }
    if (page) sw.forEach((q, k) => {
      const dx = u - q.x, dy = v - q.y;
      if (Math.abs(dx) > q.r + 14 || Math.abs(dy) > q.r + 14) return;
      const d = Math.hypot(dx, dy), cov = Math.min(1, Math.max(0, 0.5 - (d - q.r) / pp));
      if (print.frame && d > q.r + 6 && d < q.r + 9) refl = refl.map(c => c * 0.25);
      if (cov > 0) refl = refl.map((c, j) => c * (1 - cov) + pa[j] * ink[k][j] * cov);
      if (print.digits && d < q.r * 0.8 && onDigit(dx / (q.r * 0.16), dy / (q.r * 0.16), q.n)) refl = refl.map(c => c * 0.2);
    });
    for (let c = 0; c < 3; c++) P[c][i] = refl[c] * L.k[c] + L.add * (light.cast || [1, 1, 1])[c];
  }
  return { R: P[0], G: P[1], B: P[2] };
}

module.exports = { renderPage };
