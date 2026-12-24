/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Merge the listed zones into their most similar neighbour and relabel the map.
 */

/**
 * Give every listed zone the palette label of the neighbour it resembles most.
 * Cost = colour distance / (0.25 + share of the zone border). A zone that received another
 * zone is locked for this pass; chains of merges settle over the next passes. A zone walled in by
 * light lines only (no colour neighbour) opens its walls instead (mysUnwall).
 * @param {Object} st state (lab, w, h, pal, pde)
 * @param {Object} z zones from mysFlood
 * @param {number[]} todo zone ids to merge, smallest first
 * @returns {{n: number, zl: Uint8Array, adj: Map, open: number}} zones merged (0: nothing
 *   changed), new colour per zone, the touching pairs of mysAdj and the zones whose walls were
 *   opened (then the map changed elsewhere too: mysRezone cannot be used)
 */
function mysApplyMerge(st, z, todo) {
  const Z = z.Z, k = st.pal.length, nbr = Array.from({ length: Z }, () => []);
  const adj = mysAdj(z.zid, Z, st.w, st.h), f = st.face && st.face(z);
  for (const [key, len] of adj) {
    const a = Math.floor(key / Z), b = key % Z;
    nbr[a].push([b, len]);
    nbr[b].push([a, len]);
  }
  const zl = Uint8Array.from(z.lab), locked = new Uint8Array(Z), open = [];
  let moved = 0;
  for (const a of todo) {
    const list = nbr[a];
    if (locked[a] || !list.length) continue;
    let tot = 0, best = -1, bc = Infinity;
    for (const e of list) tot += e[1];
    for (let pass = st.o.ink ? 0 : 1; pass < 2 && best < 0; pass++) {
      for (const [b, len] of list) {
        if (zl[b] === mysInk() || (!pass && len / tot < st.o.inkShare)) continue;
        const d = st.pde[zl[a] * k + zl[b]], c = (f ? f.gap(a, b, d) : d) / (0.25 + len / tot);
        if (c < bc) { bc = c; best = b; }
      }
    }
    if (best < 0 && !st.o.ink && st.light) { open.push(a); continue; }
    if (best < 0) {
      if (st.o.ink || st.o.lineLight || z.area[a] < st.plan.swallow) { zl[a] = mysInk(); moved++; }
      continue;
    }
    zl[a] = zl[best];
    locked[best] = 1;
    moved++;
  }
  for (let i = 0; i < st.lab.length; i++) st.lab[i] = zl[z.zid[i]];
  const u = mysUnwall(st, z, open);
  return { n: moved + u, zl, adj, open: u };
}
