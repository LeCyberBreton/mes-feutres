/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Label every pixel with its nearest palette colour (CIEDE2000, via histogram cells).
 */

/**
 * Assign each pixel the index of the closest palette entry.
 * @param {Object} h histogram from mysHist
 * @param {Uint8ClampedArray} rgb interleaved RGB bytes
 * @param {number} n number of pixels
 * @param {Array<{lab: number[]}>} pal chosen palette (at most 255 entries)
 * @param {boolean} [cells] return the index per histogram cell instead
 * @returns {Uint8Array} palette index per pixel
 */
function mysAssign(h, rgb, n, pal, cells) {
  const near = new Uint8Array(h.m);
  for (let j = 0; j < h.m; j++) {
    const L = h.lab[3 * j], a = h.lab[3 * j + 1], b = h.lab[3 * j + 2];
    let best = 0, bd = Infinity;
    for (let c = 0; c < pal.length; c++) {
      const q = pal[c].lab, d = mysDe00(L, a, b, q[0], q[1], q[2]);
      if (d < bd) { bd = d; best = c; }
    }
    near[j] = best;
  }
  if (cells) return near;
  const lab = new Uint8Array(n), b = h.bits || 5, sh = 8 - b;
  for (let i = 0, p = 0; i < n; i++, p += 3) {
    const k = ((rgb[p] >> sh) << (2 * b)) | ((rgb[p + 1] >> sh) << b) | (rgb[p + 2] >> sh);
    lab[i] = near[h.slot[k]];
  }
  return lab;
}
