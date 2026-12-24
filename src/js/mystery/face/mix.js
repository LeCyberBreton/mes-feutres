/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The 1 x 1 convolution, where the networks spend most of their time.
 */

/**
 * Full convolution by a 1 x 1 kernel (most of the work): four outputs at a time.
 * @param {Object} t input tensor
 * @param {Float32Array} K weights, [out][in]
 * @param {Float32Array} B bias per output channel
 * @param {number} c number of output channels
 * @returns {Object} output tensor
 */
function mysNetMix(t, K, B, c) {
  const n = t.h * t.w, ci = t.c, d = new Float32Array(n * c), D = t.d;
  for (let f = 0; f < c; f += 4) {
    const a = f * ci, k1 = f + 1 < c ? a + ci : a, k2 = f + 2 < c ? a + 2 * ci : a,
      k3 = f + 3 < c ? a + 3 * ci : a;
    for (let p = 0, i = 0, o = f; p < n; p++, i += ci, o += c) {
      let v = B[f], v1 = B[f + 1], v2 = B[f + 2], v3 = B[f + 3];
      for (let q = 0; q < ci; q++) {
        const u = D[i + q];
        v += u * K[a + q]; v1 += u * K[k1 + q]; v2 += u * K[k2 + q]; v3 += u * K[k3 + q];
      }
      d[o] = v;
      if (f + 1 < c) d[o + 1] = v1;
      if (f + 2 < c) d[o + 2] = v2;
      if (f + 3 < c) d[o + 3] = v3;
    }
  }
  return { h: t.h, w: t.w, c, d };
}
