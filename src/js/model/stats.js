/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Counters of a set and of the whole collection.
 */

/**
 * Counters of a set (épuisés, reserve, pieces, to buy, colours known, favourites, notes), cached on
 * the set until the next rebuild.
 * @param {MarkerSet} set - the set
 * @returns {Object}
 */
function setStats(set) {
  if (set.st) return set.st;
  let out = 0, res = 0, sum = 0, buy = 0, cart = 0, known = 0, fav = 0, note = 0;
  for (const n of set.list) {
    const m = mInfo(set, n);
    if (m.o) out++;
    if (m.r > 0) { res++; sum += m.r; }
    if (m.b) buy++;
    if (m.o || m.b) cart++;
    if (m.color) known++;
    if (m.fav) fav++;
    if (m.note) note++;
  }
  return (set.st = { total: set.list.length, out, res, sum, buy, cart, known, fav, note });
}

/**
 * Counters of the whole collection (the shopping list counts the markers to buy and the sets to buy).
 * @returns {Object}
 */
function totals() {
  const t = { out: 0, res: 0, sum: 0, cart: wishSets().length, known: 0, all: 0, fav: 0, note: 0 };
  for (const P of M.prods) for (const s of P.sets) { const x = setStats(s); t.out += x.out; t.res += x.res; t.sum += x.sum; t.cart += x.cart; t.known += x.known; t.all += x.total; t.fav += x.fav; t.note += x.note; }
  return t;
}
