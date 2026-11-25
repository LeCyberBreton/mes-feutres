/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file makeSet(): one set of the model, from its catalogue entry and the changes the person made to it.
 */

/**
 * Builds a set of the model: its name, its numbers (the typed list without the hidden ones) and its colours.
 * @param {Object} ev - the changes of the person to this set (entry of S.e, possibly empty): name n, numbers u, hidden numbers x, type t
 * @param {string} id - set id
 * @param {string} name - the name the set has in the catalogue (or when it was added)
 * @param {string} nums - the numbers as typed in the catalogue (or when it was added)
 * @param {{product: Product, colors?: Object, est?: string[], tag?: string, src?: string, type?: string, custom?: boolean}} o - its product and what the catalogue says about it
 * @returns {MarkerSet}
 */
function makeSet(ev, id, name, nums, o) {
  const u = typeof ev.u === 'string' ? ev.u : nums;
  const ps = parseSpec(u);
  const exs = new Set(Array.isArray(ev.x) ? ev.x : []);
  const list = exs.size ? ps.list.filter(k => !exs.has(k)) : ps.list;
  return { id, pid: o.product.id, name: ev.n != null ? ev.n : name, nums: u, list, errors: ps.errors, hidden: ps.list.length - list.length, colors: o.colors || {}, est: new Set(o.est || []), tag: o.tag || '', src: o.src || '', custom: !!o.custom, type: setTypeOf(ev.t, o.type), product: o.product };
}
