/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The other operations of the two networks: pooling, enlarging, and the values taken one by
 * one.
 */

/**
 * Pooling over k x k windows: the largest value, or the mean of the whole picture (the only two
 * the networks use).
 * @param {Object} t input tensor
 * @param {boolean} max true for the largest value of 2 x 2 windows, false for the mean of
 *   everything
 * @returns {Object} output tensor
 */
function mysNetPool(t, max) {
  const c = t.c, h = max ? t.h >> 1 : 1, w = max ? t.w >> 1 : 1, d = new Float32Array(h * w * c);
  if (!max) {
    for (let i = 0; i < t.d.length; i++) d[i % c] += t.d[i] / (t.h * t.w);
    return { h, w, c, d };
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (2 * y * t.w + 2 * x) * c, j = i + t.w * c;
      for (let f = 0; f < c; f++) {
        d[(y * w + x) * c + f] = Math.max(t.d[i + f], t.d[i + c + f], t.d[j + f], t.d[j + c + f]);
      }
    }
  }
  return { h, w, c, d };
}

/**
 * Enlarge twice, bilinear, pixel centres aligned.
 * @param {Object} t input tensor
 * @returns {Object} output tensor, twice as high and wide
 */
function mysNetUp(t) {
  const c = t.c, h = t.h * 2, w = t.w * 2, d = new Float32Array(h * w * c);
  for (let y = 0, o = 0; y < h; y++) {
    const v = Math.max(0, y / 2 - 0.25), a = Math.floor(v), b = Math.min(t.h - 1, a + 1),
      fy = v - a;
    for (let x = 0; x < w; x++) {
      const u = Math.max(0, x / 2 - 0.25), l = Math.floor(u), r = Math.min(t.w - 1, l + 1),
        fx = u - l;
      for (let f = 0; f < c; f++, o++) {
        const p = t.d[(a * t.w + l) * c + f] * (1 - fx) + t.d[(a * t.w + r) * c + f] * fx;
        const q = t.d[(b * t.w + l) * c + f] * (1 - fx) + t.d[(b * t.w + r) * c + f] * fx;
        d[o] = p * (1 - fy) + q * fy;
      }
    }
  }
  return { h, w, c, d };
}

/**
 * Last layer of the silhouette network: each point gives a 2 x 2 block of one channel.
 * @param {Object} t input tensor
 * @param {Float32Array} K weights [2][2][in]
 * @param {Float32Array} B bias
 * @returns {Object} output tensor, twice as high and wide, one channel
 */
function mysNetSpread(t, K, B) {
  const h = t.h * 2, w = t.w * 2, d = new Float32Array(h * w);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = ((y >> 1) * t.w + (x >> 1)) * t.c, k = ((y & 1) * 2 + (x & 1)) * t.c;
      let v = B[0];
      for (let f = 0; f < t.c; f++) v += t.d[i + f] * K[k + f];
      d[y * w + x] = v;
    }
  }
  return { h, w, c: 1, d };
}

/**
 * One of the operations applied to each value alone.
 * @param {string} op its name
 * @returns {function(number): number} the operation
 */
function mysNetOne(op) {
  if (op === 'RELU') return (v) => (v > 0 ? v : 0);
  if (op === 'LOGISTIC') return (v) => 1 / (1 + Math.exp(-v));
  return (v) => (v * Math.min(6, Math.max(0, v + 3))) / 6;         // HARD_SWISH
}

/**
 * Add or multiply two tensors; the second may hold one value per channel only.
 * @param {Object} a first tensor
 * @param {Object} b second tensor
 * @param {boolean} mul multiply instead of add
 * @returns {Object} output tensor
 */
function mysNetTwo(a, b, mul) {
  const d = new Float32Array(a.d.length), n = b.d.length;
  for (let i = 0; i < d.length; i++) d[i] = mul ? a.d[i] * b.d[i % n] : a.d[i] + b.d[i % n];
  return { h: a.h, w: a.w, c: a.c, d };
}
