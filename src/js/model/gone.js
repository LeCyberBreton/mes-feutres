/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The sets that are not in the collection (taken out by the person): what they are, and their markers with a colour.
 */

/**
 * The product of a set that is no longer in the collection: the live product when there is one, otherwise a stand-in
 * built from the catalogue and the changes of the person (name, kind of marker).
 * @param {string} pid - product id
 * @returns {Product} the product (stand-ins have gone: true)
 */
function goneProduct(pid) {
  if (M.pmap[pid]) return M.pmap[pid];
  const pv = (S.p || {})[pid] || {}, cp = CAT.products.find(p => p.id === pid);
  const brand = pv.b != null ? pv.b : (cp ? cp.brand : ''), name = pv.n != null ? pv.n : (cp ? T(cp.name) : T('Produit'));
  return { id: pid, brand, name, custom: !cp, kind: kindOf(pv.k, cp ? cp.kind : kindGuess(brand + ' ' + name)), sets: [], gone: true };
}

/**
 * Every set taken out of the collection, catalogue sets and sets the person had added, in catalogue order (cached in M.gone).
 * They are built like the sets of the model and carry gone: true.
 * @returns {MarkerSet[]}
 */
function goneSets() {
  if (M.gone) return M.gone;
  const out = [], eov = S.e || {}, inCat = new Set();
  const add = (id, name, nums, o) => { const s = makeSet(eov[id], id, name, nums, o); s.gone = true; out.push(s); };
  for (const p of CAT.products) for (const s of p.sets) {
    inCat.add(s.id);
    if (eov[s.id] && eov[s.id].z) add(s.id, T(s.name), s.nums, { colors: s.colors, est: s.est, tag: s.tag && T(s.tag), src: s.src && T(s.src), type: s.type, product: goneProduct(p.id) });
  }
  for (const id in eov) if (!inCat.has(id) && eov[id].z && eov[id].p) add(id, eov[id].n || T('Coffret'), eov[id].u || '', { custom: true, product: goneProduct(eov[id].p) });
  return (M.gone = out);
}

/**
 * The markers of the catalogue sets that are not in the collection and that have a colour, with their Lab value (cached in M.gidx):
 * what you could buy.
 * @returns {Array<{m: Marker, lab: number[]}>}
 */
function goneIndex() {
  if (M.gidx) return M.gidx;
  const a = [];
  for (const s of goneSets()) if (!s.custom) for (const n of s.list) { const m = mInfo(s, n); if (m.color) a.push({ m, lab: hex2lab(m.color) }); }
  return (M.gidx = a);
}

/**
 * The patch that takes a set out of the collection; when it is the last set of its product, the product goes too.
 * @param {MarkerSet} set - a set of the collection
 * @returns {Patch}
 */
function deletePatch(set) {
  const patch = { e: { [set.id]: { z: 1 } } };
  if (set.product.sets.length <= 1) patch.p = { [set.product.id]: { z: 1 } };
  return patch;
}

/**
 * The patch that puts a removed set back (and its product, when the product had gone with it, and out of the list of sets to buy).
 * @param {MarkerSet} set - a set from goneSets()
 * @returns {Patch}
 */
function restorePatch(set) {
  const patch = { e: { [set.id]: { z: 0 } } }, pv = (S.p || {})[set.product.id];
  if (pv && pv.z) patch.p = { [set.product.id]: { z: 0 } };
  if (S.k && S.k.w && S.k.w[set.id]) patch.k = { w: { [set.id]: 0 } };
  return patch;
}

/**
 * How many projects have picked a marker of a set by hand (they will have to pick another one when the set goes).
 * @param {MarkerSet} set - the set
 * @returns {number}
 */
function setProjects(set) {
  const pre = set.id + ':';
  return pjAll().filter(p => pjList(p).some(e => Array.isArray(e) && typeof e[1] === 'string' && e[1].indexOf(pre) === 0)).length;
}
