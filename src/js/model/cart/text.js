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
  const gs = cartGroups(), ws = wishSets();
  if (!gs.length && !ws.length) return T('Rien à racheter.');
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
