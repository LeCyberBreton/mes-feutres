/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list by supplier: the cheapest supplier of each marker, the best total shipping included,
 * or everything at one supplier, and the comparison of the suppliers.
 */

/**
 * How the list is read: by set (the prices of the sets), by supplier (« best »: the cheapest supplier of each
 * marker; « opt »: the combination of suppliers with the lowest total, shipping included), or at one supplier.
 * @returns {string} "set", "best", "opt" or "one" ("set" when there is no supplier)
 */
function cartMode() {
  const m = S.k && S.k.sm;
  return (m === 'best' || m === 'opt' || m === 'one') && supList().length ? m : 'set';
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
 * The supplier the person chose for a marker in the list by supplier (S.k.ov), or "".
 * @param {Marker} m - the marker
 * @returns {string}
 */
const cartForced = m => (S.k && isObj(S.k.ov) && typeof S.k.ov[m.key] === 'string' ? S.k.ov[m.key] : '');

/**
 * The quote with the lowest price (the first by name in a tie).
 * @param {Array<Object>} qs - quotes from supQuotes(), priced ones
 * @returns {?Object}
 */
const cartCheapest = qs => qs.slice().sort((a, b) => a.pr - b.pr || fold(a.n).localeCompare(fold(b.n)))[0] || null;

/**
 * Divides the markers between suppliers, each marker going to the quote that `pick` gives it.
 * @param {Array<{m: Marker, qs: Object[]}>} rows - each marker with its priced quotes
 * @param {function(Marker, Object[]): ?Object} pick - the quote of a marker, or null for none
 * @returns {{groups: Array<Object>, unpriced: Marker[], sub: number, ship: number, total: number}} groups: {s, lines: [{m, pr, ln, sub, many}], sub, ship, total} by supplier name
 */
function cartBuild(rows, pick) {
  const by = new Map(), unpriced = [];
  for (const { m, qs } of rows) {
    const q = pick(m, qs);
    if (!q) { unpriced.push(m); continue; }
    const g = by.get(q.id) || by.set(q.id, { s: q, lines: [], sub: 0 }).get(q.id), sub = r2(q.pr * m.q);
    g.lines.push({ m, pr: q.pr, ln: q.ln, sub, many: qs.length > 1 }); g.sub = r2(g.sub + sub);
  }
  const groups = Array.from(by.values()).sort((a, b) => fold(a.s.n).localeCompare(fold(b.s.n)));
  for (const g of groups) { g.ship = supShipping(g.s, g.sub); g.total = r2(g.sub + g.ship); }
  const sum = k => r2(groups.reduce((a, g) => a + g[k], 0));
  return { groups, unpriced, sub: sum('sub'), ship: sum('ship'), total: sum('total') };
}

/** Every marker of the list with its priced quotes. @returns {Array<{m: Marker, qs: Object[]}>} */
const cartRows = () => cartItems().map(m => ({ m, qs: supQuotes(m).filter(x => x.pr > 0) }));

/**
 * The list divided between suppliers. « best »: each marker goes to the supplier that sells it the cheapest, or to
 * the one the person chose for it. « opt »: the combination with the lowest total, shipping included. « one »:
 * everything goes to the given supplier. A marker with no price there is left out (unpriced).
 * @param {string} mode - "best", "opt" or "one"
 * @param {string} [one] - the supplier of the mode « one »
 * @returns {Object} the plan (see cartBuild)
 */
function cartPlan(mode, one) {
  const rows = cartRows();
  if (mode === 'one') return cartBuild(rows, (m, qs) => qs.find(x => x.id === one) || null);
  if (mode === 'opt') return cartOptimal(rows);
  return cartBuild(rows, (m, qs) => qs.find(x => x.id === cartForced(m)) || cartCheapest(qs));
}
