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
    const gs = cartGroups(), t = cartTotals(gs);
    setR(L.el, 'sub', t.n ? (t.pieces === t.n ? plural(t.n, T('feutre'), T('feutres')) : plural(t.n, T('référence'), T('références')) + ' · ' + plural(t.pieces, T('feutre'), T('feutres'))) : T('Liste vide'));
    setR(L.el, 'body', gs.map(cartGroupHTML).join('') || `<p class="empty">${T('Rien à racheter pour l’instant.<br>Les feutres « Je ne l’ai plus » et « Acheter plus tard » apparaissent ici.')}</p>`);
    setR(L.el, 'foot', t.n ? cartFootHTML(t) : '');
  }
};
