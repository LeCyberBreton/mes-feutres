/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The plain bilateral pass and distance transform, as they were before 2.39: the tests
 * require the faster ones to give the same values, to the last bit.
 */
'use strict';

/**
 * Plain bilateral pass, 5 x 5 taps `k` pixels apart, weights multiplied at every tap.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {number} sigma range sigma in L1 colour units
 * @param {number} k tap spacing
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} smoothed grid
 */
function plainSmooth1(g, sigma, k) {
  const w = g.w, h = g.h, rw = new Float32Array(766), sp = new Float32Array(25);
  for (let d = 0; d < 766; d++) rw[d] = Math.exp(-(d * d) / (2 * sigma * sigma));
  for (let j = 0; j < 25; j++) {
    const dx = (j % 5) - 2, dy = ((j / 5) | 0) - 2;
    sp[j] = Math.exp(-(dx * dx + dy * dy) / 3.4);
  }
  const src = g.rgb, dst = new Uint8ClampedArray(src.length), cl = (v, n) => Math.min(n - 1, Math.max(0, v));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = (y * w + x) * 3;
      let sr = 0, sg = 0, sb = 0, sw = 0;
      for (let dy = 0; dy < 5; dy++) {
        for (let dx = 0; dx < 5; dx++) {
          const q = (cl(y + (dy - 2) * k, h) * w + cl(x + (dx - 2) * k, w)) * 3;
          const d = Math.abs(src[q] - src[p]) + Math.abs(src[q + 1] - src[p + 1]) + Math.abs(src[q + 2] - src[p + 2]);
          const wt = rw[d] * sp[dy * 5 + dx];
          sr += src[q] * wt;
          sg += src[q + 1] * wt;
          sb += src[q + 2] * wt;
          sw += wt;
        }
      }
      dst[p] = sr / sw;
      dst[p + 1] = sg / sw;
      dst[p + 2] = sb / sw;
    }
  }
  return { w, h, rgb: dst };
}

/**
 * Plain separable distance transform: columns one at a time, then rows (mysEdt1 does the 1D part).
 * @param {function} edt1 the module's mysEdt1
 * @param {Float32Array} f 0 at seeds, 1e20 elsewhere (modified)
 * @param {number} w width
 * @param {number} h height
 * @returns {Float32Array} Euclidean distance
 */
function plainEdt2(edt1, f, w, h) {
  const m = Math.max(w, h), col = new Float64Array(m), out = new Float64Array(m);
  const v = new Int32Array(m), z = new Float64Array(m + 1), res = new Float32Array(w * h);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) col[y] = f[y * w + x];
    edt1(col, h, out, v, z);
    for (let y = 0; y < h; y++) f[y * w + x] = out[y];
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) col[x] = f[y * w + x];
    edt1(col, w, out, v, z);
    for (let x = 0; x < w; x++) res[y * w + x] = Math.sqrt(out[x]);
  }
  return res;
}

module.exports = { plainSmooth1, plainEdt2 };
