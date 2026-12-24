/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Gaussian smoothing of a chain, for the ripples a few pixels long that Taubin keeps. The
 * ends of an open chain stay exactly in place (they are shared with other borders or the frame).
 */

/**
 * Smooth a polyline with a Gaussian of `sigma` points. An open chain is mirrored through its end
 * points (p[-k] = 2 p[0] - p[k]) so the ends do not move and a straight end stays straight; a
 * closed loop wraps around, with sigma at most a twelfth of its length (a loop then shrinks by
 * 13 % at most) so small loops keep their shape.
 * @param {Float32Array} pts x, y pairs
 * @param {boolean} closed true for a loop
 * @param {number} sigma standard deviation in points (below 0.5: no change)
 * @returns {Float32Array} smoothed points
 */
function mysGauss(pts, closed, sigma) {
  const n = pts.length / 2;
  const sg = closed ? Math.min(sigma, n / 12) : sigma;
  if (!(sg >= 0.5) || n < 3) return pts;
  const r = Math.ceil(2.5 * sg), k = new Float32Array(2 * r + 1);
  let sum = 0;
  for (let j = -r; j <= r; j++) {
    k[j + r] = Math.exp((-j * j) / (2 * sg * sg));
    sum += k[j + r];
  }
  const at = (i, c) => {
    if (closed) return pts[2 * (((i % n) + n) % n) + c];
    if (i < 0) return 2 * pts[c] - pts[2 * Math.min(n - 1, -i) + c];
    if (i >= n) return 2 * pts[2 * (n - 1) + c] - pts[2 * Math.max(0, 2 * (n - 1) - i) + c];
    return pts[2 * i + c];
  };
  const out = new Float32Array(pts.length);
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < 2; c++) {
      let a = 0;
      for (let j = -r; j <= r; j++) a += k[j + r] * at(i + j, c);
      out[2 * i + c] = a / sum;
    }
  }
  if (!closed) {
    out.set(pts.subarray(0, 2), 0);
    out.set(pts.subarray(pts.length - 2), pts.length - 2);
  }
  return out;
}
