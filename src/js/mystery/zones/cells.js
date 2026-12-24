/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Mystery cut, the cells: a jittered Voronoi tiling and the zones it makes with the colour
 * zones (each cell keeps the colour of the zone it comes from).
 */

/**
 * Voronoi cells of seeds on a jittered square grid (spacing c pixels, fixed pseudo-random seed,
 * so the same photo always gives the same page), measured in a gently waved plane so that the
 * cell borders curve like the colour borders and cannot be told apart from them.
 * @param {number} w width
 * @param {number} h height
 * @param {number} c spacing in pixels
 * @param {number} [seed] another tiling for another seed (0 by default)
 * @returns {{cell: Int32Array, n: number}} cell index per pixel and number of cells
 */
function mysCells(w, h, c, seed) {
  const gx = Math.ceil(w / c) + 1, gy = Math.ceil(h / c) + 1, sx = [], sy = [];
  let r = 0x9e3779b9 ^ (seed || 0);
  const rnd = () => {
    r ^= r << 13; r ^= r >>> 17; r ^= r << 5;
    return (r >>> 0) / 4294967296;
  };
  for (let j = 0; j < gy; j++) {
    for (let i = 0; i < gx; i++) {
      sx.push((i + 0.5 + 0.8 * (rnd() - 0.5)) * c);
      sy.push((j + 0.5 + 0.8 * (rnd() - 0.5)) * c);
    }
  }
  const cell = new Int32Array(w * h), a = 0.22 * c, f1 = 2.1 / c, f2 = 1.3 / c;
  for (let yy = 0; yy < h; yy++) {
    for (let xx = 0; xx < w; xx++) {
      const x = xx + a * (Math.sin(yy * f1 + 1.7) + Math.sin(xx * f2 + yy * f2 * 0.6));
      const y = yy + a * (Math.sin(xx * f1 + 0.4) + Math.sin(yy * f2 - xx * f2 * 0.7));
      const i0 = Math.floor(x / c), j0 = Math.floor(y / c);
      let best = 0, bd = Infinity;
      for (let dj = -1; dj <= 1; dj++) {
        const j = j0 + dj;
        if (j < 0 || j >= gy) continue;
        for (let di = -1; di <= 1; di++) {
          const i = i0 + di;
          if (i < 0 || i >= gx) continue;
          const k = j * gx + i, d = (sx[k] - x) ** 2 + (sy[k] - y) ** 2;
          if (d < bd) { bd = d; best = k; }
        }
      }
      cell[yy * w + xx] = best;
    }
  }
  return { cell, n: gx * gy };
}

/**
 * Zones from a key per pixel; each new zone keeps the colour of its parent zone.
 * @param {Int32Array} key key per pixel (pixels with the same key, touching, form a zone)
 * @param {Int32Array} parent parent zone per pixel
 * @param {Uint8Array} plab colour of every parent zone
 * @param {number} w width
 * @param {number} h height
 * @returns {Object} zones {zid, Z, area, lab, up (parent per zone)}
 */
function mysSubZones(key, parent, plab, w, h) {
  const f = mysFlood(key, w, h), up = new Int32Array(f.Z), lab = new Uint8Array(f.Z);
  for (let i = 0; i < key.length; i++) up[f.zid[i]] = parent[i];
  for (let k = 0; k < f.Z; k++) lab[k] = plab[up[k]];
  return { zid: f.zid, Z: f.Z, area: f.area, lab, up };
}
