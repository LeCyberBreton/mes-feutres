/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Edge-preserving smoothing (small bilateral filter) of the RGB grid.
 */

/**
 * Taps of the filter: 1 (one 5 x 5 pass), or 1, 2, 4... until the 5 x 5 kernels spaced that far
 * apart reach `reach` pixels on each side, so the smoothing covers the same millimetres at every
 * grid resolution ("a trous" passes: the cost grows with the log of the reach).
 * @param {number} reach pixels on each side to cover (0 or less: one tap of 1)
 * @returns {number[]} tap spacings, smallest first
 */
function mysSmoothSteps(reach) {
  const out = [1];
  let span = 2;
  while (span < reach) {
    const k = out[out.length - 1] * 2;
    out.push(k);
    span += 2 * k;
  }
  return out;
}

/**
 * Smooth the image with a 5 x 5 bilateral filter (range weight on the L1 colour distance).
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g source grid (left untouched)
 * @param {number} passes number of filter passes (0 copies the input)
 * @param {number} sigma range sigma in L1 colour units (about 30)
 * @param {number} [reach] pixels on each side to cover with spaced taps (mysSmoothSteps)
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} smoothed grid
 */
function mysSmooth(g, passes, sigma, reach) {
  let src = g;
  for (let pass = 0; pass < passes; pass++) {
    for (const k of mysSmoothSteps(reach || 0)) src = mysSmooth1(src, sigma, k);
  }
  return passes > 0 ? src : { w: g.w, h: g.h, rgb: Uint8ClampedArray.from(g.rgb) };
}

/**
 * Weights of the bilateral filter, range x space, for the 25 taps and the 766 L1 distances. Each
 * is the product of two Float32 values, exact in a Float64, so the page does not change.
 * @param {number} sigma range sigma in L1 colour units
 * @returns {Float64Array} weight of tap j at distance d in [j * 766 + d]
 */
function mysSmoothWeights(sigma) {
  const rw = new Float32Array(766), sp = new Float32Array(25), W = new Float64Array(25 * 766);
  for (let d = 0; d < 766; d++) rw[d] = Math.exp(-(d * d) / (2 * sigma * sigma));
  for (let j = 0; j < 25; j++) {
    const dx = (j % 5) - 2, dy = ((j / 5) | 0) - 2;
    sp[j] = Math.exp(-(dx * dx + dy * dy) / 3.4);
    for (let d = 0; d < 766; d++) W[j * 766 + d] = rw[d] * sp[j];
  }
  return W;
}

/**
 * One bilateral pass with its 5 x 5 taps `k` pixels apart.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g source grid (left untouched)
 * @param {number} sigma range sigma in L1 colour units
 * @param {number} k tap spacing in pixels
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} smoothed grid
 */
function mysSmooth1(g, sigma, k) {
  const w = g.w, h = g.h, W = mysSmoothWeights(sigma), xs = new Int32Array(w * 5);
  for (let x = 0; x < w; x++) {
    for (let t = 0; t < 5; t++) xs[x * 5 + t] = Math.min(w - 1, Math.max(0, x + (t - 2) * k));
  }
  const src = g.rgb, dst = new Uint8ClampedArray(src.length), rows = new Int32Array(5);
  for (let y = 0; y < h; y++) {
    for (let t = 0; t < 5; t++) rows[t] = Math.min(h - 1, Math.max(0, y + (t - 2) * k)) * w;
    for (let x = 0; x < w; x++) {
      const p = (y * w + x) * 3, r0 = src[p], g0 = src[p + 1], b0 = src[p + 2];
      let sr = 0, sg = 0, sb = 0, sw = 0;
      for (let dy = 0; dy < 5; dy++) {
        const row = rows[dy];
        for (let dx = 0; dx < 5; dx++) {
          const q = (row + xs[x * 5 + dx]) * 3, r = src[q], gg = src[q + 1], b = src[q + 2];
          const d = Math.abs(r - r0) + Math.abs(gg - g0) + Math.abs(b - b0);
          const wt = W[(dy * 5 + dx) * 766 + d];
          sr += r * wt;
          sg += gg * wt;
          sb += b * wt;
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
