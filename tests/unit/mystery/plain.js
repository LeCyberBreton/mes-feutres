/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The plain versions of the grid filters, as they were before they were made faster: the
 * tests require the fast ones to give the same values, to the last bit.
 */
'use strict';

/**
 * Plain separable Gaussian blur (edges clamped), one pixel at a time.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {number} sigma standard deviation in pixels
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} blurred grid
 */
function plainBlur(g, sigma) {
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

/**
 * Plain fill of the unknown pixels from the nearest known one (breadth first, 4 neighbours).
 * @param {Uint8Array|Int32Array} lab labels, filled in place
 * @param {Uint8Array} known 1 where the label is known (updated)
 * @param {number} w width
 * @param {number} h height
 */
function plainFill(lab, known, w, h) {
  const n = w * h, q = new Int32Array(n);
  let head = 0, tail = 0;
  for (let i = 0; i < n; i++) if (known[i]) q[tail++] = i;
  while (head < tail) {
    const i = q[head++], x = i % w;
    const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1];
    nb.push(i >= w ? i - w : -1, i + w < n ? i + w : -1);
    for (let k = 0; k < 4; k++) {
      const j = nb[k];
      if (j >= 0 && !known[j]) { known[j] = 1; lab[j] = lab[i]; q[tail++] = j; }
    }
  }
}

module.exports = { plainBlur, plainFill };
