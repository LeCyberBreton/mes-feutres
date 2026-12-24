/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Mystery cut: every colour zone is cut into cells of about `cellMm`, so the outlines no
 * longer show the picture; neighbouring cells often carry the same number.
 */

/**
 * Cut every zone into cells, then give each cell too small for its number to a neighbour cell of
 * the same zone (mysSplitTargets), until every cell has its number.
 * @param {Object} st state after the merge (zones, w, h, o, plan); st.zones and st.spots change
 */
function mysSplit(st) {
  if (!st.o.cellMm) return;
  const z0 = st.zones, w = st.w, h = st.h, n = w * h, ink = mysInk();
  const { cell, n: nc } = mysCells(w, h, st.o.cellMm / st.plan.s), key = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    key[i] = z0.zid[i] * nc + (z0.lab[z0.zid[i]] === ink ? 0 : cell[i]);
  }
  let z = mysSubZones(key, z0.zid, z0.lab, w, h);
  z = mysSplitBig(z, key, z0, w, h, st.o.cellMm / st.plan.s);
  let spots = mysSpots(st, z, mysPoles(st, z));
  for (let pass = 0; pass < 20; pass++) {
    const to = mysSplitTargets(z, spots, w, h);
    if (!to) break;
    for (let i = 0; i < n; i++) {
      let k = z.zid[i];
      while (to[k] >= 0) k = to[k];
      key[i] = k;
    }
    z = mysSubZones(key, z0.zid, z0.lab, w, h);
    spots = mysSpots(st, z, mysPoles(st, z));
  }
  st.zones = { zid: z.zid, Z: z.Z, area: z.area, lab: z.lab, up: z.up };
  st.zones0 = z0; st.spots = spots;
}

/**
 * For each cell without a number spot, the sibling cell (same parent) that is small and shares a
 * long border (least area / border), so cells stay close to their nominal size; a cell only goes to
 * another cell without a spot when that one is larger, so no move goes round in a circle.
 * @param {Object} z cells from mysSubZones
 * @param {Int32Array} spots spot per cell
 * @param {number} w width
 * @param {number} h height
 * @returns {Int32Array|null} target per cell (-1 = stays), or null when nothing moves
 */
function mysSplitTargets(z, spots, w, h) {
  const bad = new Map();
  for (let k = 0; k < z.Z; k++) if (spots[k] < 0 && z.lab[k] !== mysInk()) bad.set(k, new Map());
  if (!bad.size) return null;
  const add = (a, b) => {
    if (a === b || z.up[a] !== z.up[b] || !bad.has(a)) return;
    const m = bad.get(a);
    m.set(b, (m.get(b) || 0) + 1);
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x, a = z.zid[i];
      if (x + 1 < w) { add(a, z.zid[i + 1]); add(z.zid[i + 1], a); }
      if (y + 1 < h) { add(a, z.zid[i + w]); add(z.zid[i + w], a); }
    }
  }
  const to = new Int32Array(z.Z).fill(-1);
  let moved = 0;
  for (const [a, m] of bad) {
    let best = -1, bs = Infinity;
    for (const [b, len] of m) {
      const score = len < 2 ? Infinity : z.area[b] / len;
      if (score < bs || best < 0) { bs = score; best = b; }
    }
    const big = z.area[best] > z.area[a] || (z.area[best] === z.area[a] && best > a);
    const up = !bad.has(best) || big;
    if (best >= 0 && up) { to[a] = best; moved++; }
  }
  return moved ? to : null;
}

/**
 * Cut again, with a finer tiling, every cell larger than 1.5 times the nominal c x c (the waves
 * and the jitter stretch some cells): no cell much bigger than asked gives the picture away.
 * @param {Object} z cells from mysSubZones
 * @param {Int32Array} key key per pixel, rewritten
 * @param {Object} z0 colour zones (zid, lab)
 * @param {number} w width
 * @param {number} h height
 * @param {number} c nominal cell size in pixels
 * @returns {Object} cells
 */
function mysSplitBig(z, key, z0, w, h, c) {
  const cap = 1.5 * c * c, fine = mysCells(w, h, c * 0.6, 7);
  let big = 0;
  for (let k = 0; k < z.Z; k++) if (z.area[k] > cap && z.lab[k] !== mysInk()) big++;
  if (!big) return z;
  for (let i = 0; i < key.length; i++) {
    const k = z.zid[i];
    key[i] = k * fine.n + (z.area[k] > cap && z.lab[k] !== mysInk() ? fine.cell[i] : 0);
  }
  return mysSubZones(key, z0.zid, z0.lab, w, h);
}
