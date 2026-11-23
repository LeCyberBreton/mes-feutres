/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Light Gaussian blur before the edge-preserving filter: a fine texture (a woven grille, a
 * fabric, wood grain) would otherwise be kept as edges and split into blotches.
 */

/**
 * Separable Gaussian blur of an RGB grid (edges clamped).
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {number} sigma standard deviation in pixels (0 = no blur)
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} new grid (or g itself when sigma is 0)
 */
function mysBlur(g, sigma) {
  if (!(sigma > 0)) return g;
  const r = Math.ceil(sigma * 2.5), k = new Float32Array(2 * r + 1), w = g.w, h = g.h;
  let sum = 0;
  for (let i = -r; i <= r; i++) {
    k[i + r] = Math.exp((-i * i) / (2 * sigma * sigma));
    sum += k[i + r];
  }
  for (let i = 0; i < k.length; i++) k[i] /= sum;
  const tmp = new Float32Array(w * h * 3), out = new Uint8ClampedArray(w * h * 3);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      for (let c = 0; c < 3; c++) {
        let a = 0;
        for (let i = -r; i <= r; i++) {
          a += k[i + r] * g.rgb[(y * w + Math.min(w - 1, Math.max(0, x + i))) * 3 + c];
        }
        tmp[(y * w + x) * 3 + c] = a;
      }
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      for (let c = 0; c < 3; c++) {
        let a = 0;
        for (let i = -r; i <= r; i++) {
          a += k[i + r] * tmp[(Math.min(h - 1, Math.max(0, y + i)) * w + x) * 3 + c];
        }
        out[(y * w + x) * 3 + c] = a;
      }
    }
  }
  return { w, h, rgb: out };
}
