/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Helpers of the blur: the blocks it works on, which of them hold a needed pixel, its kernel.
 */

/**
 * Blocks of B × B pixels that hold a pixel with want > 0 (all of them without want).
 * @param {Float32Array|undefined} want weight per pixel
 * @param {number} w width
 * @param {number} h height
 * @param {number} B block side
 * @returns {Uint8Array} 1 per needed block, row by row (ceil(w / B) per row)
 */
function mysBlocks(want, w, h, B) {
  const bw = Math.ceil(w / B), bh = Math.ceil(h / B), need = new Uint8Array(bw * bh);
  if (!want) return need.fill(1);
  for (let y = 0; y < h; y++) {
    const o = (y / B | 0) * bw;
    for (let x = 0, i = y * w; x < w; x++, i++) if (want[i] > 0) need[o + (x / B | 0)] = 1;
  }
  return need;
}

/**
 * Side of the blocks the blur works on.
 * @returns {number} pixels
 */
function mysBlockSide() {
  return 32;
}

/**
 * Normalised Gaussian kernel.
 * @param {number} sigma standard deviation in pixels
 * @returns {Float64Array} 2r + 1 weights (r = ceil(2.5 sigma)), rounded to 32 bits like before
 */
function mysKernel(sigma) {
  const r = Math.ceil(sigma * 2.5), k = new Float32Array(2 * r + 1);
  let sum = 0;
  for (let i = -r; i <= r; i++) {
    k[i + r] = Math.exp((-i * i) / (2 * sigma * sigma));
    sum += k[i + r];
  }
  for (let i = 0; i < k.length; i++) k[i] /= sum;
  return Float64Array.from(k);
}
