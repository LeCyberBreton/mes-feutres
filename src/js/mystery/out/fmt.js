/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Compact number and path formatting (0.01 mm resolution) for the SVG and PDF writers.
 */

/**
 * Format a count of hundredths as a short decimal: 1250 → "12.5", 5 → ".05", -300 → "-3".
 * @param {number} n integer count of hundredths
 * @returns {string} decimal text without trailing zeros
 */
function mysFmt(n) {
  const a = Math.abs(n), i = Math.floor(a / 100), f = a % 100;
  let s = i ? String(i) : '';
  if (f) s += '.' + (f < 10 ? '0' + f : String(f)).replace(/0$/, '');
  return (n < 0 && (i || f) ? '-' : '') + (s || '0');
}

/**
 * SVG path data of one curve, as relative cubics. Offsets are taken between rounded
 * positions, so rounding never accumulates along the path.
 * @param {Float32Array} c curve in mm [x0, y0, (c1x, c1y, c2x, c2y, x, y)...]
 * @param {boolean} closed append "z"
 * @returns {string} path data
 */
function mysPathD(c, closed) {
  let x = Math.round(c[0] * 100), y = Math.round(c[1] * 100);
  let s = 'M' + mysFmt(x) + ' ' + mysFmt(y) + 'c';
  for (let i = 2; i < c.length; i += 6) {
    const v = [];
    for (let j = 0; j < 6; j += 2) {
      v.push(Math.round(c[i + j] * 100) - x, Math.round(c[i + j + 1] * 100) - y);
    }
    x += v[4];
    y += v[5];
    v.forEach((n, k) => {
      s += (n < 0 || (i === 2 && k === 0) ? '' : ' ') + mysFmt(n);
    });
  }
  return s + (closed ? 'z' : '');
}

/**
 * Escape text for XML content.
 * @param {string} s raw text
 * @returns {string} escaped text
 */
function mysEsc(s) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  return String(s).replace(/[&<>"]/g, (c) => map[c]);
}
