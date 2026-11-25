/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list as plain text (share / copy) and money formatting.
 */

/**
 * Formats an amount with the currency of the list.
 * @param {number} n - the amount
 * @returns {string}
 */
function fmtMoney(n) { const c = kCur(), s = fmtNum(n); return LANG === 'en' && /^[$£€¥]$/.test(c) ? c + s : s + ' ' + c; }

/**
 * The whole list as text, quantities, prices and links included, ready for a message.
 * @returns {string}
 */
function cartText() {
  const gs = cartGroups(), ws = wishSets(), mode = cartMode();
  if (!gs.length && !ws.length) return T('Rien à racheter.');
  if (mode !== 'set' && gs.length) return cartTextSup(cartCurrent(), ws);
  const t = cartTotals(gs), out = [];
  if (gs.length) out.push(T('À racheter :') + ' ' + plural(t.pieces, T('feutre'), T('feutres')) + (t.priced ? ' · ≈ ' + fmtMoney(t.total) : ''));
  for (const g of gs) {
    out.push('', `${g.P.brand} ${g.P.name} (${setShort(g.s)})`);
    out.push(g.arr.map(m => m.num + (m.q > 1 ? ' ×' + m.q : '') + (m.o ? ' (' + T('épuisé') + ')' : '')).join(', '));
    if (g.pr) out.push(`${g.q} × ${fmtMoney(g.pr)} = ${fmtMoney(g.sub)}`);
    if (g.ln) out.push(g.ln);
  }
  if (ws.length) {
    out.push(...(gs.length ? [''] : []), T('Coffrets à acheter :'));
    for (const s of ws) out.push(`${s.product.brand} ${s.product.name} (${setShort(s)})` + (kLink(s.id) ? ' ' + kLink(s.id) : ''));
  }
  return out.join('\n');
}

/**
 * One supplier of the list as text: its markers with quantity and price, then its subtotal, shipping and total.
 * @param {Object} g - a group of cartPlan()
 * @returns {string[]} the lines
 */
function cartTextGroup(g) {
  const out = [g.s.n + (g.s.w ? ' ' + g.s.w : '')];
  for (const l of g.lines) out.push(`${l.m.set.product.brand} ${l.m.num}${l.m.q > 1 ? ' ×' + l.m.q : ''} = ${fmtMoney(l.sub)}` + (l.ln ? ' ' + l.ln : ''));
  out.push(fmtMoney(g.sub) + (g.ship ? ' + ' + T('port {0}', fmtMoney(g.ship)) : '') + ' = ' + fmtMoney(g.total));
  return out;
}

/**
 * The list read by supplier as text: for each supplier its markers with quantity and price, the shipping and
 * the total, then the markers without a price and the sets to buy.
 * @param {Object} plan - from cartPlan()
 * @param {MarkerSet[]} ws - the sets to buy
 * @returns {string}
 */
function cartTextSup(plan, ws) {
  const out = [T('À racheter :') + ' ' + (plan.groups.length ? '≈ ' + fmtMoney(plan.total) + (plan.ship ? ' (' + T('dont {0} de port', fmtMoney(plan.ship)) + ')' : '') : '–')];
  for (const g of plan.groups) out.push('', ...cartTextGroup(g));
  if (plan.unpriced.length) out.push('', T('Sans prix') + ' : ' + plan.unpriced.map(m => `${m.set.product.brand} ${m.num}${m.q > 1 ? ' ×' + m.q : ''}`).join(', '));
  if (ws.length) { out.push('', T('Coffrets à acheter :')); for (const s of ws) out.push(`${s.product.brand} ${s.product.name} (${setShort(s)})` + (kLink(s.id) ? ' ' + kLink(s.id) : '')); }
  return out.join('\n');
}
