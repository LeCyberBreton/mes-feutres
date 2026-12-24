/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Zone adjacency: shared border length between every pair of neighbouring zones.
 */

/**
 * Count the pixel pairs shared by each pair of zones.
 * @param {Int32Array} zid zone id per pixel
 * @param {number} Z number of zones
 * @param {number} w width
 * @param {number} h height
 * @returns {Map<number, number>} key a * Z + b (a < b) → shared border length in pixels
 */
function mysAdj(zid, Z, w, h) {
  const m = new Map();
  const add = (a, b) => {
    if (a === b) return;
    const k = a < b ? a * Z + b : b * Z + a;
    m.set(k, (m.get(k) || 0) + 1);
  };
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      if (x + 1 < w) add(zid[i], zid[i + 1]);
      if (y + 1 < h) add(zid[i], zid[i + w]);
    }
  }
  return m;
}
