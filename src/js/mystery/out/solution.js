/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The solution: the label map painted with the colour of each zone's marker.
 */

/**
 * The finished picture of a page, ready to be drawn under its outlines: one RGBA pixel per
 * grid pixel, and where the grid lies on the page (millimetres).
 * @param {Object} r result of mysResult (labels, w, h, k, draw)
 * @returns {{w: number, h: number, x: number, y: number, mmw: number, mmh: number,
 *   rgba: Uint8ClampedArray}} solution
 */
function mysSolution(r) {
  const n = r.w * r.h, out = new Uint8ClampedArray(n * 4), rows = r.draw.rows;
  const white = [255, 255, 255];
  for (let i = 0, j = 0; i < n; i++, j += 4) {
    const row = rows[r.labels[i]], c = (row && row.rgb) || white; // no row: paper
    out[j] = c[0];
    out[j + 1] = c[1];
    out[j + 2] = c[2];
    out[j + 3] = 255;
  }
  const b = r.draw.box;
  return { w: r.w, h: r.h, x: b.x, y: b.y, mmw: r.w * r.k, mmh: r.h * r.k, rgba: out };
}
