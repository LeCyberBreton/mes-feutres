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
  const gs = cartGroups();
  if (!gs.length) return T('Rien à racheter.');
  const t = cartTotals(gs);
  const out = [T('À racheter :') + ' ' + plural(t.pieces, T('feutre'), T('feutres')) + (t.priced ? ' · ≈ ' + fmtMoney(t.total) : '')];
  for (const g of gs) {
    out.push('', `${g.P.brand} ${g.P.name} (${setShort(g.s)})`);
    out.push(g.arr.map(m => m.num + (m.q > 1 ? ' ×' + m.q : '') + (m.o ? ' (' + T('épuisé') + ')' : '')).join(', '));
    if (g.pr) out.push(`${g.q} × ${fmtMoney(g.pr)} = ${fmtMoney(g.sub)}`);
    if (g.ln) out.push(g.ln);
  }
  return out.join('\n');
}
