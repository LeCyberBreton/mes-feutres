/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Fit a chain with as few cubic Beziers as the tolerance allows.
 */

/**
 * Cumulative chord length along the chain (n + 1 entries; the last one closes a loop).
 * @param {Float32Array} p vertices
 * @param {boolean} closed true for a loop
 * @returns {Float64Array} distance from vertex 0 to each vertex
 */
function mysCum(p, closed) {
  const n = p.length / 2, c = new Float64Array(n + 1);
  for (let i = 1; i < n; i++) {
    c[i] = c[i - 1] + Math.hypot(p[2 * i] - p[2 * i - 2], p[2 * i + 1] - p[2 * i - 1]);
  }
  c[n] = c[n - 1] + (closed ? Math.hypot(p[0] - p[2 * n - 2], p[1] - p[2 * n - 1]) : 0);
  return c;
}

/**
 * Find, for each segment whose curve strays more than tol from the chain, the worst vertex.
 * @param {Float32Array} p vertices
 * @param {number[]} idx kept indices
 * @param {Float64Array} segs control points from mysCtrl
 * @param {boolean} closed true for a loop
 * @param {number} tol tolerance
 * @param {Float64Array} cum cumulative lengths from mysCum
 * @returns {number[]} vertex indices to add
 */
function mysWorst(p, idx, segs, closed, tol, cum) {
  const n = p.length / 2, m = idx.length, ns = closed ? m : m - 1, add = [];
  for (let s = 0; s < ns; s++) {
    const i0 = idx[s], i1 = s + 1 < m ? idx[s + 1] : n, span = cum[i1] - cum[i0];
    if (i1 - i0 < 2 || span <= 0) continue;
    let worst = 0, at = -1;
    for (let k = i0 + 1; k < i1; k++) {
      const q = mysBez(segs, s * 8, (cum[k] - cum[i0]) / span), kk = k % n;
      const e = Math.hypot(q[0] - p[2 * kk], q[1] - p[2 * kk + 1]);
      if (e > worst) { worst = e; at = kk; }
    }
    if (worst > tol) add.push(at);
  }
  return add;
}

/**
 * Add a vertex in the middle of the largest gap of a loop (a loop needs 4 kept vertices).
 * @param {number[]} idx kept indices (ascending)
 * @param {number} n number of vertices of the loop
 * @returns {number[]} indices with one more entry
 */
function mysSplitGap(idx, n) {
  let bi = 0, bg = -1, mid = 0;
  idx.forEach((a, i) => {
    const b = i + 1 < idx.length ? idx[i + 1] : idx[0] + n;
    if (b - a > bg) { bg = b - a; bi = i; mid = Math.floor((a + b) / 2) % n; }
  });
  return idx.concat([mid]).sort((x, y) => x - y);
}

/**
 * Simplify then fit a chain; segments that stray from the chain are split until within tol.
 * @param {Float32Array} p smoothed vertices
 * @param {boolean} closed true for a loop
 * @param {number} tol tolerance in the unit of p
 * @returns {Float32Array} curve [x0, y0, (c1x, c1y, c2x, c2y, x, y)...]
 */
function mysFitChain(p, closed, tol) {
  const n = p.length / 2;
  let idx = mysSimplify(p, closed, tol);
  while (closed && idx.length < 4 && idx.length < n) idx = mysSplitGap(idx, n);
  const cum = mysCum(p, closed);
  let segs = mysCtrl(p, idx, closed);
  for (let r = 0; r < 4; r++) {
    const add = mysWorst(p, idx, segs, closed, tol, cum);
    if (!add.length) break;
    idx = idx.concat(add).sort((a, b) => a - b);
    segs = mysCtrl(p, idx, closed);
  }
  return mysPack(p, idx, segs, closed);
}
