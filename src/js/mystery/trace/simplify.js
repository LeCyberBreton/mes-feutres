/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Douglas-Peucker simplification of a chain (iterative, open or closed).
 */

/**
 * Keep the vertices needed to stay within `tol` of the chain.
 * @param {Float32Array} p vertices x, y, x, y, ...
 * @param {boolean} closed true for a loop (it is cut at vertex 0 and the farthest vertex)
 * @param {number} tol maximal distance to the chain, in the unit of p
 * @returns {number[]} kept vertex indices, ascending; includes 0 (and n - 1 when open)
 */
function mysSimplify(p, closed, tol) {
  const n = p.length / 2, keep = new Uint8Array(n), t2 = tol * tol, stack = [];
  const X = (i) => p[2 * (i % n)], Y = (i) => p[2 * (i % n) + 1];
  keep[0] = 1;
  if (closed) {
    let far = 1, fd = -1;
    for (let i = 1; i < n; i++) {
      const d = (X(i) - X(0)) ** 2 + (Y(i) - Y(0)) ** 2;
      if (d > fd) { fd = d; far = i; }
    }
    keep[far] = 1;
    stack.push([0, far], [far, n]);
  } else {
    keep[n - 1] = 1;
    stack.push([0, n - 1]);
  }
  while (stack.length) {
    const [a, b] = stack.pop();
    if (b - a < 2) continue;
    const ax = X(a), ay = Y(a), dx = X(b) - ax, dy = Y(b) - ay, L2 = dx * dx + dy * dy;
    let md = -1, mk = -1;
    for (let k = a + 1; k < b; k++) {
      const px = X(k) - ax, py = Y(k) - ay;
      const d2 = L2 > 0 ? (px * dy - py * dx) ** 2 / L2 : px * px + py * py;
      if (d2 > md) { md = d2; mk = k; }
    }
    if (md > t2) {
      keep[mk % n] = 1;
      stack.push([a, mk], [mk, b]);
    }
  }
  const out = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(i);
  return out;
}
