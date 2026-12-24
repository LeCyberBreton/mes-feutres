/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The few operations of the two small neural networks of the « Visages » mode (convolutions,
 * pooling, resizing), on plain typed arrays {h, w, c, d} stored row by row, channels last.
 */

/**
 * Padding before the first row (or column), as TensorFlow counts it.
 * @param {number} n size of the input
 * @param {number} m size of the output
 * @param {number} k size of the kernel
 * @param {number} s stride
 * @param {number} valid 1 when the network asks for no padding
 * @returns {number} rows (or columns) added before
 */
function mysNetPad(n, m, k, s, valid) {
  return valid ? 0 : Math.max(0, (m - 1) * s + k - n) >> 1;
}

/**
 * Full convolution.
 * @param {Object} t input tensor
 * @param {Float32Array} K weights, [out][ky][kx][in]
 * @param {Float32Array} B bias per output channel
 * @param {number[]} q [kernel height, kernel width, stride, valid]
 * @param {number[]} sh output shape [1, h, w, c]
 * @returns {Object} output tensor
 */
function mysNetConv(t, K, B, q, sh) {
  const [kh, kw, s, valid] = q, h = sh[1], w = sh[2], c = sh[3], ci = t.c,
    d = new Float32Array(h * w * c);
  const pt = mysNetPad(t.h, h, kh, s, valid), pl = mysNetPad(t.w, w, kw, s, valid);
  if (kh * kw * s === 1) return mysNetMix(t, K, B, c);
  let o = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const y0 = y * s - pt, x0 = x * s - pl;
      for (let f = 0, k0 = 0; f < c; f++, k0 += kh * kw * ci) {
        let v = B[f];
        for (let ky = Math.max(0, -y0); ky < kh && y0 + ky < t.h; ky++) {
          for (let kx = Math.max(0, -x0); kx < kw && x0 + kx < t.w; kx++) {
            let i = ((y0 + ky) * t.w + x0 + kx) * ci, k = k0 + (ky * kw + kx) * ci;
            for (const e = i + ci; i < e; i++, k++) v += t.d[i] * K[k];
          }
        }
        d[o++] = v;
      }
    }
  }
  return { h, w, c, d };
}

/**
 * Convolution of each channel by its own kernel (same arguments as mysNetConv; weights
 * [ky][kx][c]).
 * @param {Object} t input tensor
 * @param {Float32Array} K weights
 * @param {Float32Array} B bias per channel
 * @param {number[]} q [kernel height, kernel width, stride, valid]
 * @param {number[]} sh output shape
 * @returns {Object} output tensor
 */
function mysNetDepth(t, K, B, q, sh) {
  const [kh, kw, s, valid] = q, h = sh[1], w = sh[2], c = sh[3], d = new Float32Array(h * w * c);
  const pt = mysNetPad(t.h, h, kh, s, valid), pl = mysNetPad(t.w, w, kw, s, valid);
  for (let y = 0, o = 0; y < h; y++) {
    for (let x = 0; x < w; x++, o += c) {
      const y0 = y * s - pt, x0 = x * s - pl;
      for (let f = 0; f < c; f++) d[o + f] = B[f];
      for (let ky = Math.max(0, -y0); ky < kh && y0 + ky < t.h; ky++) {
        for (let kx = Math.max(0, -x0); kx < kw && x0 + kx < t.w; kx++) {
          const i = ((y0 + ky) * t.w + x0 + kx) * c, k = (ky * kw + kx) * c;
          for (let f = 0; f < c; f++) d[o + f] += t.d[i + f] * K[k + f];
        }
      }
    }
  }
  return { h, w, c, d };
}
