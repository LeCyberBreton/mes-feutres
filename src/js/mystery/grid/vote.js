/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Smooth the colour borders by a vote over a disc about r pixels wide: each colour is
 * blurred as a mask and every pixel takes the colour that covers most of its neighbourhood. The
 * 3 x 3 mode filter only removes single pixels; this removes the 1 mm ripples that photo grain
 * and JPEG blocks leave along a straight edge.
 */

/**
 * Box blur (radius r, two passes: close to a Gaussian) of a mask, in place.
 * @param {Float32Array} a values, changed
 * @param {Float32Array} t scratch of the same size
 * @param {number} w width
 * @param {number} h height
 * @param {number} r radius in pixels
 */
function mysBox2(a, t, w, h, r) {
  const n = 2 * r + 1, S = new Float64Array(w);
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < h; y++) {
      let s = 0;
      const o = y * w;
      for (let x = -r; x <= r; x++) s += a[o + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) {
        t[o + x] = s / n;
        s += a[o + (x + r + 1 < w ? x + r + 1 : w - 1)] - a[o + (x > r ? x - r : 0)];
      }
    }
    S.fill(0);   /* columns summed row by row: same sums, same order, read in memory order */
    for (let y = -r; y <= r; y++) {
      const o = Math.min(h - 1, Math.max(0, y)) * w;
      for (let x = 0; x < w; x++) S[x] += t[o + x];
    }
    for (let y = 0; y < h; y++) {
      const o = y * w, oa = Math.min(h - 1, y + r + 1) * w, ob = Math.max(0, y - r) * w;
      for (let x = 0; x < w; x++) { a[o + x] = S[x] / n; S[x] += t[oa + x] - t[ob + x]; }
    }
  }
}

/**
 * Vote filter on a label grid.
 * @param {Uint8Array} lab label per pixel
 * @param {number} w width
 * @param {number} h height
 * @param {number} r radius in pixels (0 = no change)
 * @returns {Uint8Array} new labels (or lab itself when r < 1)
 */
function mysVote(lab, w, h, r) {
  if (!(r >= 1)) return lab;
  const n = w * h, used = new Set(lab), best = new Float32Array(n), out = Uint8Array.from(lab);
  const a = new Float32Array(n), t = new Float32Array(n);
  for (const l of used) {
    for (let i = 0; i < n; i++) a[i] = lab[i] === l ? 1 : 0;
    mysBox2(a, t, w, h, r);
    for (let i = 0; i < n; i++) {
      if (a[i] > best[i] + 1e-6 || (lab[i] === l && a[i] >= best[i] - 1e-6)) {
        best[i] = a[i];
        out[i] = l;
      }
    }
  }
  return out;
}
