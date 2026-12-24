/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Finds the faces of a photo: the network looks at the whole photo, then at overlapping
 * squares of it, so that small faces are seen too. Nothing here says who somebody is: only where a
 * face is.
 */

/**
 * A square of the photo, scaled to n x n (mean of the pixels when reduced); outside the photo:
 * black.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g photo
 * @param {number[]} sq [x, y, side] in photo pixels
 * @param {number} n size wanted
 * @param {number} lo value given to black (-1 for the face network, 0 for the silhouette)
 * @returns {{h: number, w: number, c: number, d: Float32Array}} input tensor
 */
function mysFaceCrop(g, sq, n, lo) {
  const d = new Float32Array(n * n * 3).fill(lo), k = sq[2] / n,
    m = Math.max(1, Math.min(4, Math.round(k)));
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const s = [0, 0, 0];
      for (let j = 0; j < m * m; j++) {
        const px = Math.floor(sq[0] + (x + ((j % m) + 0.5) / m) * k);
        const py = Math.floor(sq[1] + (y + (Math.floor(j / m) + 0.5) / m) * k);
        if (px < 0 || py < 0 || px >= g.w || py >= g.h) continue;
        for (let c = 0; c < 3; c++) s[c] += g.rgb[(py * g.w + px) * 3 + c];
      }
      for (let c = 0; c < 3; c++) d[(y * n + x) * 3 + c] = lo + ((1 - lo) * s[c]) / (255 * m * m);
    }
  }
  return { h: n, w: n, c: 3, d };
}

/**
 * The squares looked at: the whole photo, then squares of its short side, then of half of it.
 * @param {number} w photo width
 * @param {number} h photo height
 * @returns {number[][]} [x, y, side]
 */
function mysFaceSquares(w, h) {
  const S = Math.max(w, h), m = Math.min(w, h), out = [[(w - S) / 2, (h - S) / 2, S]];
  for (const side of [m, m / 2]) {
    if (side === S) continue;
    const nx = Math.ceil((w - side) / (side * 0.7) - 0.01) + 1,
      ny = Math.ceil((h - side) / (side * 0.7) - 0.01) + 1;
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        out.push([nx > 1 ? (i * (w - side)) / (nx - 1) : 0,
          ny > 1 ? (j * (h - side)) / (ny - 1) : 0, side]);
      }
    }
  }
  return out;
}

/**
 * Faces seen in one square: score, box and six points (eyes, nose, mouth, ears), in photo pixels.
 * @param {Object<number, Object>} T tensors of the network
 * @param {number[]} sq the square
 * @param {number} min lowest score kept
 * @returns {Array<{s: number, x: number, y: number, r: number, p: number[]}>} centre, half size,
 *   points
 */
function mysFaceRead(T, sq, min) {
  const out = [], k = sq[2] / 128;
  for (const [ps, pr, n, a] of [[160, 166, 16, 2], [163, 169, 8, 6]]) {
    for (let i = 0; i < n * n * a; i++) {
      const s = 1 / (1 + Math.exp(-T[ps].d[i]));
      if (s < min) continue;
      const c = Math.floor(i / a), ax = (((c % n) + 0.5) / n) * 128,
        ay = ((Math.floor(c / n) + 0.5) / n) * 128;
      const q = T[pr].d.subarray(i * 16, i * 16 + 16), p = [];
      for (let j = 4; j < 16; j += 2) p.push(sq[0] + (ax + q[j]) * k, sq[1] + (ay + q[j + 1]) * k);
      out.push({ s, x: sq[0] + (ax + q[0]) * k, y: sq[1] + (ay + q[1]) * k,
        r: ((q[2] + q[3]) / 4) * k, p });
    }
  }
  return out;
}

/**
 * One face per place: the best score first, the others that overlap it are left out.
 * @param {Array} all faces of every square
 * @returns {Array} faces, best first (at most 12)
 */
function mysFaceKeep(all) {
  const out = [];
  for (const f of all.sort((a, b) => b.s - a.s)) {
    if (!out.some((o) => Math.hypot(o.x - f.x, o.y - f.y) < Math.max(o.r, f.r))) out.push(f);
  }
  return out.slice(0, 12);
}
