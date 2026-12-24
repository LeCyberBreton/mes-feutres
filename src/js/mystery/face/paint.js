/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Paints the map of the parts (map.js) over the grid, with the silhouette of each person.
 */

/**
 * The silhouette around one face, sharpened on the photo (guided filter: where the photo has an
 * edge, the silhouette follows it), as a square of the grid.
 * @param {Object} net silhouette network
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {Object} f face, in grid pixels
 * @returns {{x: number, y: number, n: number, k: number, a: Float32Array}} corner, side in points,
 *   grid pixels per point, chance (0 to 1) of being on the person
 */
function mysFaceBody(net, g, f) {
  const side = f.r * 6.4, x = f.x - side / 2, y = f.y - side * 0.42, N = 256,
    t = mysFaceCrop(g, [x, y, side], N, 0);
  const p = mysNetRun(net, t)[249].d, n = N * N, I = new Float32Array(n),
    tmp = new Float32Array(n), R = 3;
  const box = (fn) => { const o = Float32Array.from(I, fn); mysBox2(o, tmp, N, N, R); return o; };
  for (let i = 0; i < n; i++) I[i] = 0.3 * t.d[3 * i] + 0.59 * t.d[3 * i + 1] + 0.11 *
    t.d[3 * i + 2];
  const mi = box((v) => v), mp = box((v, i) => p[i]), ii = box((v) => v * v),
    ip = box((v, i) => v * p[i]);
  const A = ii.map((v, i) => (ip[i] - mi[i] * mp[i]) / (v - mi[i] * mi[i] + 0.0008)),
    B = A.map((v, i) => mp[i] - v * mi[i]);
  mysBox2(A, tmp, N, N, R);
  mysBox2(B, tmp, N, N, R);
  return { x, y, n: N, k: side / N, a: A.map((v, i) => v * I[i] + B[i]) };
}

/**
 * Read the silhouette at a point of the grid (between its points).
 * @param {Object} b from mysFaceBody
 * @param {number} x column
 * @param {number} y row
 * @returns {number} chance of being on the person (0 outside the square)
 */
function mysFaceOn(b, x, y) {
  const u = (x - b.x) / b.k - 0.5, v = (y - b.y) / b.k - 0.5, i = Math.floor(u),
    j = Math.floor(v), n = b.n;
  if (i < 0 || j < 0 || i > n - 2 || j > n - 2) return 0;
  const fx = u - i, fy = v - j, q = j * n + i;
  return (b.a[q] * (1 - fx) + b.a[q + 1] * fx) * (1 - fy) +
    (b.a[q + n] * (1 - fx) + b.a[q + n + 1] * fx) * fy;
}

/**
 * The map of the parts for every face; where two faces meet, the nearest one wins.
 * @param {Object} net silhouette network
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {Array} faces faces in grid pixels
 * @returns {Uint8Array} part per pixel: 0, 2, 3 or 4
 */
function mysFaceMap(net, g, faces) {
  const w = g.w, out = new Uint8Array(w * g.h), near = new Float32Array(w * g.h).fill(1e9);
  for (const f of faces) {
    const b = mysFaceBody(net, g, f), a = mysFaceAxes(f), S = b.n * b.k;
    const skin = mysFaceTone(g, a, 0.45, 0.55, 0.33), hair = mysFaceTone(g, a, -1.25, 0.4, 0.15);
    for (let y = Math.max(0, Math.ceil(b.y)); y < Math.min(g.h, b.y + S); y++) {
      for (let x = Math.max(0, Math.ceil(b.x)); x < Math.min(w, b.x + S); x++) {
        const i = y * w + x, d = Math.hypot(x - f.x, y - f.y) / f.r;
        if (d >= near[i] || (d > 0.6 && mysFaceOn(b, x, y) < 0.5)) continue;
        const c = mysLab(g.rgb[3 * i], g.rgb[3 * i + 1], g.rgb[3 * i + 2]);
        const part = mysFacePart(a, f.p, x, y, mysFaceFar(c, skin), mysFaceFar(c, hair));
        near[i] = d;
        out[i] = part;
      }
    }
  }
  return out;
}
