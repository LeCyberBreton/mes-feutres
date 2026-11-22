/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list grouped by set, and its totals.
 */

/**
 * The shopping list grouped by set: markers to buy (épuisés and « acheter plus tard »), quantity,
 * price and link.
 * @returns {Array<Object>}
 */
function cartGroups() {
  const gs = [];
  for (const P of M.prods) for (const s of P.sets) {
    const arr = s.list.map(k => mInfo(s, k)).filter(m => m.o || m.b);
    if (!arr.length) continue;
    arr.forEach(m => { m.q = kq(m.key); });
    const q = arr.reduce((a, m) => a + m.q, 0), pr = kPrice(s.id);
    gs.push({ P, s, arr, q, pr, ln: kLink(s.id), sub: pr ? r2(pr * q) : 0 });
  }
  return gs;
}

/**
 * Totals of the groups: markers, pieces, total price and how many sets have no price.
 * @param {Array<Object>} gs - groups from cartGroups()
 * @returns {Object}
 */
function cartTotals(gs) {
  let n = 0, pieces = 0, total = 0, unpriced = 0;
  for (const g of gs) { n += g.arr.length; pieces += g.q; if (g.pr) total += g.sub; else unpriced++; }
  return { n, pieces, total: r2(total), unpriced, priced: gs.length - unpriced };
}
