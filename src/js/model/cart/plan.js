/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list by supplier: the cheapest supplier of each marker, or everything at one supplier,
 * with the shipping costs, and the comparison of the suppliers.
 */

/**
 * How the list is read: by set (the prices of the sets), by cheapest supplier of each marker, or at one supplier.
 * @returns {string} "set", "best" or "one" ("set" when there is no supplier)
 */
function cartMode() {
  const m = S.k && S.k.sm;
  return (m === 'best' || m === 'one') && supList().length ? m : 'set';
}

/**
 * The supplier chosen for the mode « un seul fournisseur »: the one stored when it still exists, else the first.
 * @returns {string} a supplier id, "" when there is none
 */
function cartOne() {
  const ls = supList(), id = S.k && S.k.so;
  return ls.some(s => s.id === id) ? id : (ls[0] ? ls[0].id : '');
}

/**
 * The shipping a supplier asks for an order: nothing from the free-shipping amount, nothing for an empty order.
 * @param {{sp: number, fr: number}} s - the supplier
 * @param {number} sub - the price of the markers
 * @returns {number}
 */
const supShipping = (s, sub) => (sub > 0 && s.sp > 0 && !(s.fr > 0 && sub >= s.fr) ? s.sp : 0);

/**
 * Every marker of the shopping list, with its quantity (m.q).
 * @returns {Marker[]}
 */
const cartItems = () => cartGroups().reduce((a, g) => a.concat(g.arr), []);

/**
 * The list divided between suppliers. « best »: each marker goes to the supplier that sells it the cheapest.
 * « one »: everything goes to the given supplier. A marker with no price there is left out (unpriced).
 * @param {string} mode - "best" or "one"
 * @param {string} [one] - the supplier of the mode « one »
 * @returns {{groups: Array<Object>, unpriced: Marker[], sub: number, ship: number, total: number}} groups: {s, lines: [{m, pr, ln, sub}], sub, ship, total} by supplier name
 */
function cartPlan(mode, one) {
  const by = new Map(), unpriced = [];
  for (const m of cartItems()) {
    const qs = supQuotes(m).filter(x => x.pr > 0);
    const q = mode === 'one' ? qs.find(x => x.id === one) : qs.sort((a, b) => a.pr - b.pr || fold(a.n).localeCompare(fold(b.n)))[0];
    if (!q) { unpriced.push(m); continue; }
    const g = by.get(q.id) || by.set(q.id, { s: q, lines: [], sub: 0 }).get(q.id), sub = r2(q.pr * m.q);
    g.lines.push({ m, pr: q.pr, ln: q.ln, sub }); g.sub = r2(g.sub + sub);
  }
  const groups = Array.from(by.values()).sort((a, b) => fold(a.s.n).localeCompare(fold(b.s.n)));
  for (const g of groups) { g.ship = supShipping(g.s, g.sub); g.total = r2(g.sub + g.ship); }
  const sum = k => r2(groups.reduce((a, g) => a + g[k], 0));
  return { groups, unpriced, sub: sum('sub'), ship: sum('ship'), total: sum('total') };
}

/**
 * What it would cost to buy the whole list at each supplier, shipping included, to pick the best: the suppliers
 * that sell every marker come first, the cheapest of them marked.
 * @returns {Array<{s: Object, n: number, missing: number, sub: number, ship: number, total: number, best: boolean}>}
 */
function cartCompare() {
  const n = cartItems().length;
  const rows = supList().map(s => { const p = cartPlan('one', s.id); return { s, n: n - p.unpriced.length, missing: p.unpriced.length, sub: p.sub, ship: p.ship, total: p.total, best: false }; }).filter(r => r.n > 0);
  rows.sort((a, b) => a.missing - b.missing || a.total - b.total);
  if (rows[0] && !rows[0].missing && rows.filter(r => !r.missing).length > 1) rows[0].best = true;
  return rows;
}
