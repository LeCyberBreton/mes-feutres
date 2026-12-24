/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file After a merge pass, the zones and the distance map are brought up to date where the page
 * changed instead of over the whole grid; the result is the one mysFlood and mysDist would give.
 */

/**
 * Zones after a merge pass: touching zones that now have the same colour become one (union of
 * the zone graph instead of every pixel). The new zone takes the smallest old id, so the numbers
 * keep the raster order of mysFlood. `z.zid` is renumbered in place.
 * @param {Object} z zones before the pass (mysFlood)
 * @param {Uint8Array} zl new colour per old zone
 * @param {Map<number, number>} adj touching pairs of mysAdj (key a * Z + b)
 * @param {number} w width
 * @returns {{z: Object, up: Int32Array, boxes: number[][]}} new zones, new id per old zone and
 *   the box [x0, y0, x1, y1, old id] of every zone that changed colour
 */
function mysRezone(z, zl, adj, w) {
  const Z = z.Z, par = Int32Array.from({ length: Z }, (_, i) => i);
  const find = (a) => {
    while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; }
    return a;
  };
  for (const key of adj.keys()) {
    const a = Math.floor(key / Z), b = key % Z;
    if (zl[a] !== zl[b]) continue;
    const ra = find(a), rb = find(b);
    if (ra !== rb) par[Math.max(ra, rb)] = Math.min(ra, rb);
  }
  const up = new Int32Array(Z), box = new Map();
  let n = 0;
  for (let a = 0; a < Z; a++) {
    const r = find(a);
    up[a] = r === a ? n++ : up[r];
    if (zl[a] !== z.lab[a]) box.set(a, [w, Infinity, -1, -1, a]);
  }
  const zid = z.zid, area = new Int32Array(n), lab = new Uint8Array(n);
  for (let a = 0; a < Z; a++) { area[up[a]] += z.area[a]; lab[up[a]] = zl[a]; }
  for (let i = 0; i < zid.length; i++) {
    const b = box.size ? box.get(zid[i]) : undefined;
    if (b) {
      const x = i % w, y = (i - x) / w;
      if (x < b[0]) b[0] = x;
      if (y < b[1]) b[1] = y;
      if (x > b[2]) b[2] = x;
      if (y > b[3]) b[3] = y;
    }
    zid[i] = up[zid[i]];
  }
  return { z: { zid, Z: n, area, lab }, up, boxes: [...box.values()] };
}
