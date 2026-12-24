/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Minimum and maximum filters. Wide windows use the van Herk / Gil-Werman method (three
 * comparisons per pixel whatever the radius); a maximum does not depend on the order it is taken
 * in, so the values are those of the plain filter.
 */

/**
 * Running maximum of a line padded with -Infinity: line[i] = max of f[i .. i + 2r] (van Herk).
 * @param {Float64Array} f values, with r of -Infinity on each side, length a multiple of 2r + 1
 * @param {Float64Array} g prefix maxima (work array, same length)
 * @param {Float64Array} b suffix maxima (work array, same length)
 * @param {number} r radius
 * @param {number} cnt number of outputs; the result is left in g[0 .. cnt - 1]
 */
function mysHerk(f, g, b, r, cnt) {
  const L = 2 * r + 1, len = f.length;
  for (let i = 0; i < len; i++) g[i] = i % L === 0 ? f[i] : Math.max(g[i - 1], f[i]);
  for (let i = len - 1; i >= 0; i--) b[i] = i % L === L - 1 ? f[i] : Math.max(b[i + 1], f[i]);
  for (let x = 0; x < cnt; x++) g[x] = Math.max(b[x], g[x + 2 * r]);
}

/**
 * Minimum or maximum over a (2r + 1) x (2r + 1) window, in two separable passes.
 * @param {Float32Array} a values
 * @param {number} w width
 * @param {number} h height
 * @param {number} r radius in pixels
 * @param {boolean} max true for the maximum, false for the minimum
 * @returns {Float32Array} filtered values (a new array)
 */
function mysSpread(a, w, h, r, max) {
  if (r <= 2) return mysSpreadNear(a, w, h, r, max);
  const t = new Float32Array(a.length), o = new Float32Array(a.length);
  const s = max ? 1 : -1, L = 2 * r + 1;
  const len = Math.ceil((Math.max(w, h) + 2 * r) / L) * L;
  const f = new Float64Array(len), g = new Float64Array(len), b = new Float64Array(len);
  for (let y = 0; y < h; y++) {
    f.fill(-Infinity);
    for (let x = 0; x < w; x++) f[x + r] = s * a[y * w + x];
    mysHerk(f, g, b, r, w);
    for (let x = 0; x < w; x++) t[y * w + x] = g[x];
  }
  for (let x = 0; x < w; x++) {
    f.fill(-Infinity);
    for (let y = 0; y < h; y++) f[y + r] = t[y * w + x];
    mysHerk(f, g, b, r, h);
    for (let y = 0; y < h; y++) o[y * w + x] = s * g[y];
  }
  return o;
}

/**
 * The plain filter, faster for the narrow windows (r ≤ 2).
 * @param {Float32Array} a values
 * @param {number} w width
 * @param {number} h height
 * @param {number} r radius in pixels
 * @param {boolean} max true for the maximum, false for the minimum
 * @returns {Float32Array} filtered values (a new array)
 */
function mysSpreadNear(a, w, h, r, max) {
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
