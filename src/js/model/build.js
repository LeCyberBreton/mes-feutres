/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file buildModel(): catalogue + user changes -> products, sets and their numbers.
 */

/** The model: every product with its sets (see types/model.js) and lookup maps by id. */
let M = { prods: [], pmap: {}, smap: {} };

/**
 * Builds the model from the catalogue and the changes of the person (renamed products, their kind of
 * marker, added, hidden or removed sets and numbers).
 * @returns {{prods: Product[], pmap: Object, smap: Object}}
 */
function buildModel() {
  const prods = [], pmap = {}, smap = {};
  const pov = S.p || {}, eov = S.e || {};
  const mkProd = (id, b, n, custom, kind) => {
    const pv = pov[id] || {};
    if (pv.z) return;
    const o = { id, brand: pv.b != null ? pv.b : b, name: pv.n != null ? pv.n : n, custom, kind: kindOf(pv.k, kind), sets: [] };
    prods.push(o); pmap[id] = o;
  };
  for (const p of CAT.products) mkProd(p.id, p.brand, T(p.name), false, p.kind);
  for (const id in pov) if (!pmap[id] && !pov[id].z) mkProd(id, pov[id].b || '', pov[id].n || T('Produit'), true, kindGuess((pov[id].b || '') + ' ' + (pov[id].n || '')));
  const addSet = (id, pid, name, nums, o) => {
    const ev = eov[id] || {}, P = pmap[pid];
    if (ev.z || !P) return;
    const s = makeSet(ev, id, name, nums, Object.assign(o, { product: P }));
    P.sets.push(s); smap[id] = s;
  };
  for (const p of CAT.products) for (const s of p.sets) addSet(s.id, p.id, T(s.name), s.nums, { colors: s.colors, est: s.est, tag: s.tag && T(s.tag), src: s.src && T(s.src), type: s.type });
  for (const id in eov) if (!smap[id] && eov[id].p && !eov[id].z) addSet(id, eov[id].p, eov[id].n || T('Coffret'), eov[id].u || '', { custom: true });
  return { prods, pmap, smap };
}
