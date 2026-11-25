/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list by supplier: the best total, shipping included, the plan of the current mode and the
 * comparison of the suppliers.
 */

/**
 * The combination of suppliers with the lowest total, shipping included: every group of at most eight suppliers is
 * tried, each marker going to the cheapest supplier of the group; the groups that sell the most markers come first.
 * @param {Array<{m: Marker, qs: Object[]}>} rows - from cartRows()
 * @returns {Object} the plan (see cartBuild)
 */
function cartOptimal(rows) {
  const ids = supList().map(s => s.id).slice(0, 8); let best = null;
  for (let mask = 1; mask < (1 << ids.length); mask++) {
    const allow = new Set(ids.filter((_, i) => (mask >> i) & 1)), p = cartBuild(rows, (m, qs) => cartCheapest(qs.filter(x => allow.has(x.id))));
    if (!best || p.unpriced.length < best.unpriced.length || (p.unpriced.length === best.unpriced.length && p.total < best.total)) best = p;
  }
  return best || cartBuild(rows, () => null);
}

/**
 * The plan of the mode the list is read in, null when it is read by set.
 * @returns {?Object}
 */
function cartCurrent() {
  const mode = cartMode();
  return mode === 'set' ? null : cartPlan(mode, cartOne());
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
