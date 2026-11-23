/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Crack-edge lattice: the unit edges between pixels that belong to different zones.
 * Vertices are pixel corners (x, y), 0 <= x <= w, 0 <= y <= h. Horizontal edge (x, y) joins
 * (x, y) to (x + 1, y); vertical edge (x, y) joins (x, y) to (x, y + 1). Both live in one
 * array: horizontals first, verticals from offset `vo`. Edges on the picture frame are
 * never marked: the frame is drawn exactly, on its own.
 */

/**
 * Mark every interior edge that separates two different zones (value 1; bit 2 = visited).
 * @param {Int32Array} zid zone id per pixel
 * @param {number} w width
 * @param {number} h height
 * @returns {{w: number, h: number, vo: number, e: Uint8Array}} edge masks
 */
function mysMasks(zid, w, h) {
  const vo = (h + 1) * w, e = new Uint8Array(vo + h * (w + 1));
  for (let y = 1; y < h; y++) {
    for (let x = 0; x < w; x++) if (zid[(y - 1) * w + x] !== zid[y * w + x]) e[y * w + x] = 1;
  }
  for (let y = 0; y < h; y++) {
    for (let x = 1; x < w; x++) {
      if (zid[y * w + x - 1] !== zid[y * w + x]) e[vo + y * (w + 1) + x] = 1;
    }
  }
  return { w, h, vo, e };
}

/**
 * Index of the edge leaving vertex (x, y) in direction d (0 up, 1 right, 2 down, 3 left).
 * @param {Object} m masks from mysMasks
 * @param {number} x vertex x
 * @param {number} y vertex y
 * @param {number} d direction
 * @returns {number} index into m.e, or -1 outside the lattice
 */
function mysEdgeIdx(m, x, y, d) {
  const w = m.w, h = m.h;
  if (d === 0) return y > 0 ? m.vo + (y - 1) * (w + 1) + x : -1;
  if (d === 1) return x < w ? y * w + x : -1;
  if (d === 2) return y < h ? m.vo + y * (w + 1) + x : -1;
  return x > 0 ? y * w + x - 1 : -1;
}

/**
 * Number of marked edges meeting at vertex (x, y).
 * @param {Object} m masks from mysMasks
 * @param {number} x vertex x
 * @param {number} y vertex y
 * @returns {number} degree 0..4
 */
function mysDegree(m, x, y) {
  let c = 0;
  for (let d = 0; d < 4; d++) {
    const i = mysEdgeIdx(m, x, y, d);
    if (i >= 0 && m.e[i]) c++;
  }
  return c;
}

/**
 * Direction of the unvisited edge that continues a chain through a degree-2 vertex.
 * @param {Object} m masks from mysMasks
 * @param {number} x vertex x
 * @param {number} y vertex y
 * @param {number} d direction we arrived with
 * @returns {number} next direction, or -1 when none is left
 */
function mysNextDir(m, x, y, d) {
  for (let t = 0; t < 3; t++) {
    const nd = (d + (t === 0 ? 0 : t === 1 ? 1 : 3)) % 4, i = mysEdgeIdx(m, x, y, nd);
    if (i >= 0 && m.e[i] === 1) return nd;
  }
  return -1;
}
