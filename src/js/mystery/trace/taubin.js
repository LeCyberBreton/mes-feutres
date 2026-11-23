/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Taubin smoothing (lambda | mu): removes the pixel staircase without shrinking shapes.
 */

/**
 * Smooth a chain. The two end vertices of an open chain stay fixed, so chains that meet at a
 * junction or touch the picture frame keep meeting exactly there.
 * @param {Float32Array} pts vertices x, y, x, y, ...
 * @param {boolean} closed true for a loop
 * @param {number} iters number of lambda + mu pairs (0 returns the input)
 * @returns {Float32Array} smoothed vertices (a new array)
 */
function mysTaubin(pts, closed, iters) {
  const n = pts.length / 2;
  let a = Float32Array.from(pts), b = new Float32Array(a.length);
  if (n < 3 || iters < 1) return a;
  const ks = [0.5, -0.53];
  for (let it = 0; it < iters * 2; it++) {
    const k = ks[it & 1];
    for (let i = 0; i < n; i++) {
      const o = 2 * i;
      if (!closed && (i === 0 || i === n - 1)) {
        b[o] = a[o];
        b[o + 1] = a[o + 1];
        continue;
      }
      const q = 2 * (i === 0 ? n - 1 : i - 1), r = 2 * (i === n - 1 ? 0 : i + 1);
      b[o] = a[o] + k * (0.5 * (a[q] + a[r]) - a[o]);
      b[o + 1] = a[o + 1] + k * (0.5 * (a[q + 1] + a[r + 1]) - a[o + 1]);
    }
    const t = a;
    a = b;
    b = t;
  }
  return a;
}
