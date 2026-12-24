/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Single-stroke digit font for the zone numbers (no font file, identical on every printer).
 */

/**
 * Sample an elliptic arc as a polyline (degrees, y axis pointing down).
 * @param {number} cx centre x
 * @param {number} cy centre y
 * @param {number} rx radius x
 * @param {number} ry radius y
 * @param {number} a0 start angle
 * @param {number} a1 end angle
 * @param {number} n number of segments
 * @returns {number[][]} points [[x, y], ...]
 */
function mysArc(cx, cy, rx, ry, a0, a1, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return pts;
}

/**
 * Digit strokes on a 6 x 10 unit box, origin top-left, y down.
 * @returns {Object<string, number[][][]>} digit → list of polylines
 */
function mysDigits() {
  const A = mysArc, g = {};
  g['0'] = [A(3, 5, 2.7, 4.8, 0, 360, 18)];
  g['1'] = [[[1.3, 2.3], [3.3, 0.2], [3.3, 9.8]]];
  g['2'] = [A(3, 2.9, 2.6, 2.7, 180, 400, 12).concat([[0.4, 9.8], [5.7, 9.8]])];
  g['3'] = [A(3, 2.6, 2.5, 2.5, 200, 450, 10).concat(A(3, 7.4, 2.7, 2.5, 270, 520, 12))];
  g['4'] = [[[4.3, 9.8], [4.3, 0.2], [0.2, 7], [5.9, 7]]];
  g['5'] = [[[5.2, 0.3], [1, 0.3], [0.7, 4.4]].concat(A(2.9, 6.6, 2.8, 3.1, 250, 520, 14))];
  const stem = [[4.9, 0.6], [3, 0.1], [1.2, 1.6], [0.4, 4.5]];
  g['6'] = [stem.concat(A(3, 6.6, 2.7, 3.2, 180, 540, 18))];
  g['7'] = [[[0.4, 0.3], [5.6, 0.3], [2.2, 9.8]]];
  g['8'] = [A(3, 2.7, 2.3, 2.5, 90, 450, 14), A(3, 7.4, 2.8, 2.4, 270, 630, 14)];
  g['9'] = g['6'].map((l) => l.map((p) => [6 - p[0], 10 - p[1]]));
  return g;
}

/**
 * Scale the digits to millimetres and build the SVG <defs> that draw them.
 * @param {number} u size of one font unit in mm (digit height = 10 u)
 * @returns {{adv: number, polys: Object, defs: string}} digit advance in mm, polylines in mm,
 *   and `<path id="d0">…` definitions for use with <use>
 */
function mysGlyphs(u) {
  const src = mysDigits(), polys = {}, defs = [];
  const f = (v) => mysFmt(Math.round(v * 100));
  Object.keys(src).forEach((k) => {
    polys[k] = src[k].map((l) => l.map((p) => [p[0] * u, p[1] * u]));
    const d = polys[k].map((l) =>
      l.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1])).join('')).join('');
    defs.push('<path id="d' + k + '" d="' + d + '"/>');
  });
  return { adv: 7 * u, polys, defs: defs.join('') };
}
