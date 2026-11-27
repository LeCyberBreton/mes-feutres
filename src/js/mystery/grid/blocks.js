/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Which square blocks of a grid hold at least one pixel that is needed.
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
