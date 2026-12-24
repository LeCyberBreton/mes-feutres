/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Squares around the faces.
 */

/**
 * A square of the grid around a point, cut at the edges.
 * @param {Object} st state (w, h)
 * @param {number} x centre column
 * @param {number} y centre row
 * @param {number} r half side
 * @returns {number[]} [x0, y0, x1, y1), whole pixels
 */
function mysFaceBox(st, x, y, r) {
  const cut = (v, m) => Math.max(0, Math.min(m, Math.round(v)));
  return [cut(x - r, st.w), cut(y - r, st.h), cut(x + r, st.w), cut(y + r, st.h)];
}

/**
 * Join the squares that overlap, so that no part of the photo is worked on twice.
 * @param {number[][]} list squares [x0, y0, x1, y1)
 * @returns {number[][]} rectangles that do not overlap
 */
function mysFaceJoin(list) {
  const out = [];
  for (let b of list) {
    for (let k = 0; k < out.length; k++) {
      const o = out[k];
      if (b[0] >= o[2] || o[0] >= b[2] || b[1] >= o[3] || o[1] >= b[3]) continue;
      b = [Math.min(b[0], o[0]), Math.min(b[1], o[1]), Math.max(b[2], o[2]), Math.max(b[3], o[3])];
      out.splice(k, 1);
      k = -1;
    }
    out.push(b);
  }
  return out;
}
