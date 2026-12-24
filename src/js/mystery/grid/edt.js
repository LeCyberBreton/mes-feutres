/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Exact Euclidean distance transform (Felzenszwalb-Huttenlocher) and zone border distance.
 */

/**
 * One-dimensional squared distance transform of f[0..n).
 * @param {Float64Array} f input costs (0 at seeds, a huge value elsewhere)
 * @param {number} n length
 * @param {Float64Array} d output squared distances
 * @param {Int32Array} v scratch (parabola positions, length n)
 * @param {Float64Array} z scratch (parabola boundaries, length n + 1)
 */
function mysEdt1(f, n, d, v, z) {
  let k = 0;
  v[0] = 0;
  z[0] = -1e20;
  z[1] = 1e20;
  for (let q = 1; q < n; q++) {
    let s;
    for (;;) {
      const p = v[k];
      s = (f[q] + q * q - (f[p] + p * p)) / (2 * q - 2 * p);
      if (s > z[k]) break;
      k--;
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = 1e20;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    d[q] = (q - v[k]) * (q - v[k]) + f[v[k]];
  }
}

/**
 * Distance of every pixel to the nearest seed (value 0 in `f`); `f` is used as scratch.
 * @param {Float32Array} f 0 at seed pixels, 1e20 elsewhere (modified)
 * @param {number} w width
 * @param {number} h height
 * @returns {Float32Array} Euclidean distance in pixels
 */
function mysEdt2(f, w, h) {
  const m = Math.max(w, h), col = new Float64Array(m), out = new Float64Array(m), B = 16;
  const v = new Int32Array(m), z = new Float64Array(m + 1), res = new Float32Array(w * h);
  const cols = new Float32Array(B * h);       /* 16 columns read and written row by row (cache) */
  for (let x0 = 0; x0 < w; x0 += B) {
    const nb = Math.min(B, w - x0);
    for (let y = 0; y < h; y++) for (let b = 0; b < nb; b++) cols[b * h + y] = f[y * w + x0 + b];
    for (let b = 0; b < nb; b++) {
      for (let y = 0; y < h; y++) col[y] = cols[b * h + y];
      mysEdt1(col, h, out, v, z);
      for (let y = 0; y < h; y++) cols[b * h + y] = out[y];
    }
    for (let y = 0; y < h; y++) for (let b = 0; b < nb; b++) f[y * w + x0 + b] = cols[b * h + y];
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) col[x] = f[y * w + x];
    mysEdt1(col, w, out, v, z);
    for (let x = 0; x < w; x++) res[y * w + x] = Math.sqrt(out[x]);
  }
  return res;
}

/**
 * Distance of every pixel to the nearest border pixel (zone change or picture frame).
 * The free radius of a zone is the maximum of this map inside it, plus half a pixel.
 * @param {Int32Array} zid zone id per pixel
 * @param {number} w width
 * @param {number} h height
 * @returns {Float32Array} distance in pixels
 */
function mysDist(zid, w, h) {
  const f = new Float32Array(w * h);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const c = zid[i];
      const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1 ||
        zid[i - 1] !== c || zid[i + 1] !== c || zid[i - w] !== c || zid[i + w] !== c;
      f[i] = edge ? 0 : 1e20;
    }
  }
  return mysEdt2(f, w, h);
}
