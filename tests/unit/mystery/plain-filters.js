/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The plain box, minimum and maximum filters, as they were before they were made faster
 * (see plain.js).
 */
'use strict';

/**
 * Plain box filter, two passes, edges clamped (in place in a, t is work space).
 * @param {Float32Array} a values
 * @param {Float32Array} t work array
 * @param {number} w width
 * @param {number} h height
 * @param {number} r radius
 */
function plainBox2(a, t, w, h, r) {
  const n = 2 * r + 1;
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < h; y++) {
      let s = 0;
      const o = y * w;
      for (let x = -r; x <= r; x++) s += a[o + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) {
        t[o + x] = s / n;
        s += a[o + Math.min(w - 1, x + r + 1)] - a[o + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let y = -r; y <= r; y++) s += t[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) {
        a[y * w + x] = s / n;
        s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x];
      }
    }
  }
}

/**
 * Plain minimum or maximum over a (2r + 1) square window.
 * @param {Float32Array} a values
 * @param {number} w width
 * @param {number} h height
 * @param {number} r radius
 * @param {boolean} max true for the maximum
 * @returns {Float32Array} filtered values
 */
function plainSpread(a, w, h, r, max) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length), s = max ? 1 : -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = -Infinity;
      const k1 = Math.min(w - 1, x + r);
      for (let k = Math.max(0, x - r); k <= k1; k++) v = Math.max(v, s * a[y * w + k]);
      t[y * w + x] = v;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = -Infinity;
      const k1 = Math.min(h - 1, y + r);
      for (let k = Math.max(0, y - r); k <= k1; k++) v = Math.max(v, t[k * w + x]);
      o[y * w + x] = s * v;
    }
  }
  return o;
}

module.exports = { plainBox2, plainSpread };
