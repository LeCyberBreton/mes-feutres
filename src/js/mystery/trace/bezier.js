/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Cubic Bezier segments through the kept vertices of a chain.
 */

/**
 * Control points of one cubic per segment (8 numbers: P0, C1, C2, P1). Tangents follow the
 * bisector of the neighbouring chords; at a sharp corner (turn above about 56 degrees) the
 * curve leaves and arrives along the chords instead, so it never overshoots.
 * @param {Float32Array} p all vertices of the chain
 * @param {number[]} idx kept vertex indices (ascending)
 * @param {boolean} closed true for a loop (last segment returns to the first vertex)
 * @returns {Float64Array} control points, 8 numbers per segment
 */
function mysCtrl(p, idx, closed) {
  const m = idx.length, ns = closed ? m : m - 1, out = new Float64Array(ns * 8);
  const X = (i) => p[2 * idx[(i + m) % m]], Y = (i) => p[2 * idx[(i + m) % m] + 1];
  const tin = new Float64Array(2 * m), tout = new Float64Array(2 * m);
  for (let i = 0; i < m; i++) {
    const hp = closed || i > 0, hn = closed || i < m - 1;
    let ax = hp ? X(i) - X(i - 1) : 0, ay = hp ? Y(i) - Y(i - 1) : 0;
    let bx = hn ? X(i + 1) - X(i) : 0, by = hn ? Y(i + 1) - Y(i) : 0;
    const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1;
    ax /= la; ay /= la; bx /= lb; by /= lb;
    if (!hp) { ax = bx; ay = by; }
    if (!hn) { bx = ax; by = ay; }
    const corner = hp && hn && ax * bx + ay * by < 0.55;
    let sx = ax + bx, sy = ay + by;
    const ls = Math.hypot(sx, sy) || 1;
    sx /= ls; sy /= ls;
    tin[2 * i] = corner ? ax : sx;
    tin[2 * i + 1] = corner ? ay : sy;
    tout[2 * i] = corner ? bx : sx;
    tout[2 * i + 1] = corner ? by : sy;
  }
  for (let s = 0; s < ns; s++) {
    const j = (s + 1) % m, x0 = X(s), y0 = Y(s), x1 = X(j), y1 = Y(j);
    const d = Math.hypot(x1 - x0, y1 - y0) / 3;
    out.set([x0, y0, x0 + tout[2 * s] * d, y0 + tout[2 * s + 1] * d,
      x1 - tin[2 * j] * d, y1 - tin[2 * j + 1] * d, x1, y1], s * 8);
  }
  return out;
}

/**
 * Point of a cubic at parameter t.
 * @param {Float64Array} s control points (8 numbers per segment)
 * @param {number} o offset of the segment in s
 * @param {number} t parameter in 0..1
 * @returns {number[]} [x, y]
 */
function mysBez(s, o, t) {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [a * s[o] + b * s[o + 2] + c * s[o + 4] + d * s[o + 6],
    a * s[o + 1] + b * s[o + 3] + c * s[o + 5] + d * s[o + 7]];
}

/**
 * Pack segments as [x0, y0, (c1x, c1y, c2x, c2y, x, y) per segment].
 * @param {Float32Array} p all vertices
 * @param {number[]} idx kept indices
 * @param {Float64Array} segs control points from mysCtrl
 * @param {boolean} closed true for a loop
 * @returns {Float32Array} packed curve
 */
function mysPack(p, idx, segs, closed) {
  const ns = closed ? idx.length : idx.length - 1, out = new Float32Array(2 + ns * 6);
  out[0] = p[2 * idx[0]];
  out[1] = p[2 * idx[0] + 1];
  for (let s = 0; s < ns; s++) {
    for (let j = 0; j < 6; j++) out[2 + s * 6 + j] = segs[s * 8 + 2 + j];
  }
  return out;
}
