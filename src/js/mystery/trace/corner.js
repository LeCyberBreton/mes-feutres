/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Corners: a chain is cut at its sharp turns before smoothing, so the pieces are smoothed
 * with their ends fixed and a rectangle keeps its corners (an inlay, a fret cell, a window).
 */

/**
 * Indices of the corners of a chain: turning angle between p[i - k] → p[i] and p[i] → p[i + k]
 * above `deg` degrees, the strongest within ±k.
 * @param {Float32Array} pts x, y pairs (pixel lattice)
 * @param {boolean} closed true for a loop
 * @param {number} k arm length in points
 * @param {number} deg smallest turn of a corner, in degrees
 * @returns {number[]} corner indices, increasing
 */
function mysCorners(pts, closed, k, deg) {
  const n = pts.length / 2, turn = new Float32Array(n), out = [];
  if (n < 4 * k) return out;
  const at = (i) => (closed ? ((i % n) + n) % n : i);
  for (let i = closed ? 0 : k; i < (closed ? n : n - k); i++) {
    const a = at(i - k), b = at(i + k);
    const ux = pts[2 * i] - pts[2 * a], uy = pts[2 * i + 1] - pts[2 * a + 1];
    const vx = pts[2 * b] - pts[2 * i], vy = pts[2 * b + 1] - pts[2 * i + 1];
    turn[i] = Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)) * 180 / Math.PI;
  }
  for (let i = 0; i < n; i++) {
    if (turn[i] < deg) continue;
    let top = true;
    for (let j = 1; j <= k && top; j++) {
      if (turn[at(i - j)] > turn[i] || turn[at(i + j)] >= turn[i]) top = false;
    }
    if (top) out.push(i);
  }
  return out;
}

/**
 * Cut a chain at its corners into open pieces that share their end points.
 * @param {{pts: Float32Array, closed: boolean}} ch chain
 * @param {number} k arm length in points
 * @param {number} deg smallest turn of a corner, in degrees
 * @returns {Array<{pts: Float32Array, closed: boolean}>} the pieces (the chain itself if none)
 */
function mysCutCorners(ch, k, deg) {
  const c = k >= 1 ? mysCorners(ch.pts, ch.closed, k, deg) : [];
  if (!c.length) return [ch];
  const n = ch.pts.length / 2, cuts = ch.closed ? c : [0].concat(c, [n - 1]), out = [];
  const piece = (a, b) => {
    const m = ((b - a + n) % n) + 1, p = new Float32Array(2 * m);
    for (let j = 0; j < m; j++) {
      const q = 2 * ((a + j) % n);
      p[2 * j] = ch.pts[q];
      p[2 * j + 1] = ch.pts[q + 1];
    }
    return { pts: p, closed: false };
  };
  for (let i = 0; i + 1 < cuts.length; i++) out.push(piece(cuts[i], cuts[i + 1]));
  if (ch.closed) out.push(piece(cuts[cuts.length - 1], cuts[0]));
  return out.filter((p) => p.pts.length >= 4);
}
