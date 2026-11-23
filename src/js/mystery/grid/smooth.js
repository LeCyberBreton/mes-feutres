/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Edge-preserving smoothing (small bilateral filter) of the RGB grid.
 */

/**
 * Smooth the image with a 5 x 5 bilateral filter (range weight on the L1 colour distance).
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g source grid (left untouched)
 * @param {number} passes number of filter passes (0 copies the input)
 * @param {number} sigma range sigma in L1 colour units (about 30)
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} smoothed grid
 */
function mysSmooth(g, passes, sigma) {
  const w = g.w, h = g.h, rw = new Float32Array(766), sp = new Float32Array(25);
  for (let d = 0; d < 766; d++) rw[d] = Math.exp(-(d * d) / (2 * sigma * sigma));
  for (let j = 0; j < 25; j++) {
    const dx = (j % 5) - 2, dy = ((j / 5) | 0) - 2;
    sp[j] = Math.exp(-(dx * dx + dy * dy) / 3.4);
  }
  const xs = new Int32Array(w * 5);
  for (let x = 0; x < w; x++) {
    for (let t = 0; t < 5; t++) xs[x * 5 + t] = Math.min(w - 1, Math.max(0, x + t - 2));
  }
  let src = Uint8ClampedArray.from(g.rgb);
  for (let pass = 0; pass < passes; pass++) {
    const dst = new Uint8ClampedArray(src.length);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const p = (y * w + x) * 3, r0 = src[p], g0 = src[p + 1], b0 = src[p + 2];
        let sr = 0, sg = 0, sb = 0, sw = 0;
        for (let dy = 0; dy < 5; dy++) {
          const row = Math.min(h - 1, Math.max(0, y + dy - 2)) * w;
          for (let dx = 0; dx < 5; dx++) {
            const q = (row + xs[x * 5 + dx]) * 3, r = src[q], gg = src[q + 1], b = src[q + 2];
            const d = Math.abs(r - r0) + Math.abs(gg - g0) + Math.abs(b - b0);
            const wt = rw[d] * sp[dy * 5 + dx];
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
    src = dst;
  }
  return { w, h, rgb: src };
}
