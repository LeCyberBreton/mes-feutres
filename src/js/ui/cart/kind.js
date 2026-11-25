/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « cart ».
 */

/** Layer kind "cart": the shopping list. */
KINDS.cart = {
  draw(L) {
    L.sheet.classList.add('mid');
    L.sheet.innerHTML = head(T('À racheter'), '') + '<div class="sh-scroll" data-r="body"></div><div class="cfoot" data-r="foot"></div>';
    this.update(L);
  },
  update(L) {
    const gs = cartGroups(), t = cartTotals(gs), ws = wishSets(), mode = cartMode(), one = cartOne();
    const plan = mode === 'set' ? null : cartPlan(mode, one);
    const mk = t.n ? (t.pieces === t.n ? plural(t.n, T('feutre'), T('feutres')) : plural(t.n, T('référence'), T('références')) + ' · ' + plural(t.pieces, T('feutre'), T('feutres'))) : '';
    setR(L.el, 'sub', [mk, ws.length ? plural(ws.length, T('coffret'), T('coffrets')) : ''].filter(Boolean).join(' · ') || T('Liste vide'));
    const head = t.n ? cartModeHTML(mode) + (plan ? cartCompareHTML(mode, one, !!L.props.cmp) : '') : '';
    setR(L.el, 'body', head + (plan ? cartSupHTML(plan, mode) : gs.map(cartGroupHTML).join('')) + cartWishHTML(ws) || `<p class="empty">${T('Rien à racheter pour l’instant.<br>Les feutres « Je ne l’ai plus » et « Acheter plus tard » apparaissent ici.')}</p>`);
    const ft = plan ? { priced: plan.groups.length, unpriced: plan.unpriced.length, total: plan.total, ship: plan.ship, unit: 'm', det: plan.groups.length > 1 ? plan.groups.map(g => g.s.n + ' ' + fmtMoney(g.total)).join(' · ') : '' } : t;
    setR(L.el, 'foot', t.n || ws.length ? cartFootHTML(ft) : '');
  }
};
