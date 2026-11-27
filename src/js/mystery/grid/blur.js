/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Light Gaussian blur before the edge-preserving filter: a fine texture (a woven grille, a
 * fabric, wood grain) would otherwise be kept as edges and split into blotches. Worked by blocks of
 * MYS_BLOCK pixels so that only the blocks that need it are blurred; every pixel is summed in the
 * same order as a plain blur, so the values are the same to the last bit.
 */

/** Side of the blocks the blur works on, in pixels. */
const MYS_BLOCK = 32;

/**
 * Normalised Gaussian kernel.
 * @param {number} sigma standard deviation in pixels
 * @returns {Float64Array} 2r + 1 weights (r = ceil(2.5 sigma)), rounded to 32 bits like before
 */
function mysKernel(sigma) {
  const r = Math.ceil(sigma * 2.5), k = new Float32Array(2 * r + 1);
  let sum = 0;
  for (let i = -r; i <= r; i++) {
    k[i + r] = Math.exp((-i * i) / (2 * sigma * sigma));
    sum += k[i + r];
  }
  for (let i = 0; i < k.length; i++) k[i] /= sum;
  return Float64Array.from(k);
}

/**
 * Horizontal pass for one row of one block column, three channels.
 * @param {Uint8ClampedArray} src RGB grid
 * @param {Float32Array} tmp output of the pass
 * @param {Object} q {w, y, x0, x1, K, pad}
 */
function mysBlurRow(src, tmp, q) {
  const { w, y, x0, x1, K, pad } = q, r = (K.length - 1) / 2, L = K.length;
  for (let c = 0; c < 3; c++) {
    for (let x = x0 - r; x < x1 + r; x++) pad[x - x0 + r] = src[(y * w + Math.min(w - 1, Math.max(0, x))) * 3 + c];
    for (let x = x0; x < x1; x++) {
      let a = 0;
      for (let t = 0, o = x - x0; t < L; t++) a += K[t] * pad[o + t];
      tmp[(y * w + x) * 3 + c] = a;
    }
  }
}

/**
 * Vertical pass for one block.
 * @param {Float32Array} tmp horizontal pass
 * @param {Uint8ClampedArray} out blurred grid
 * @param {Object} q {w, h, x0, x1, y0, y1, K, acc}
 */
function mysBlurCol(tmp, out, q) {
  const { w, h, x0, x1, y0, y1, K, acc } = q, r = (K.length - 1) / 2, n = 3 * (x1 - x0), a = acc.subarray(0, n);
  for (let y = y0; y < y1; y++) {
    a.fill(0);
    for (let t = 0; t < K.length; t++) {
      const kt = K[t], ro = (Math.min(h - 1, Math.max(0, y + t - r)) * w + x0) * 3;
      for (let j = 0; j < n; j++) a[j] += kt * tmp[ro + j];
    }
    out.set(a, (y * w + x0) * 3);
  }
}

/**
 * Separable Gaussian blur of an RGB grid (edges clamped).
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {number} sigma standard deviation in pixels (0 = no blur)
 * @param {Float32Array} [want] when given, only pixels with want > 0 are needed: the blocks without
 *   any are left at 0
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} new grid (or g itself when sigma is 0)
 */
function mysBlur(g, sigma, want) {
  if (!(sigma > 0)) return g;
  const K = mysKernel(sigma), r = (K.length - 1) / 2, w = g.w, h = g.h, B = MYS_BLOCK;
  const bw = Math.ceil(w / B), bh = Math.ceil(h / B), need = mysBlocks(want, w, h, B);
  const rows = new Uint8Array(h * bw), tmp = new Float32Array(w * h * 3), out = new Uint8ClampedArray(w * h * 3);
  for (let by = 0; by < bh; by++) {
    for (let bx = 0; bx < bw; bx++) {
      if (!need[by * bw + bx]) continue;
      const a = Math.max(0, by * B - r), z = Math.min(h, by * B + B + r);
      for (let y = a; y < z; y++) rows[y * bw + bx] = 1;
    }
  }
  const pad = new Float64Array(B + 2 * r), acc = new Float64Array(3 * B);
  for (let y = 0; y < h; y++) {
    for (let bx = 0; bx < bw; bx++) {
      if (rows[y * bw + bx]) mysBlurRow(g.rgb, tmp, { w, y, x0: bx * B, x1: Math.min(w, bx * B + B), K, pad });
    }
  }
  for (let by = 0; by < bh; by++) {
    for (let bx = 0; bx < bw; bx++) {
      if (!need[by * bw + bx]) continue;
      const x0 = bx * B, y0 = by * B;
      mysBlurCol(tmp, out, { w, h, x0, x1: Math.min(w, x0 + B), y0, y1: Math.min(h, y0 + B), K, acc });
    }
  }
  return { w, h, rgb: out };
}
