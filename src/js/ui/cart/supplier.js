/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list by supplier: the choice of how to read it, the comparison of the suppliers and the
 * lines of each supplier with its subtotal and its shipping.
 */

/**
 * The three ways to read the list, and a way to add suppliers when there are none.
 * @param {string} mode - the current one: "set", "best" or "one"
 * @returns {string}
 */
function cartModeHTML(mode) {
  if (!supList().length) return `<div class="cardbox"><button class="rowx" data-act="supmanage"><span class="lbl">${T('Comparer des fournisseurs')}<small>${T('Ajoute-les avec leurs prix et leurs frais de port : la liste dit où acheter le moins cher.')}</small></span><span class="chev">${ic('next')}</span></button></div>`;
  return `<div class="cmode">${pjSeg('cmode', mode, [['set', T('Par coffret')], ['best', T('Le moins cher')], ['one', T('Un fournisseur')]])}</div>`;
}

/**
 * One line of an amount with what it is made of: « 12 feutres · 9,50 € + port 4,90 € ».
 * @param {number} n - how many markers
 * @param {{sub: number, ship: number}} x - the price of the markers and the shipping
 * @param {boolean} free - the supplier has shipping costs, free for this order
 * @returns {string}
 */
const cartSupSum = (n, x, free) => plural(n, T('feutre'), T('feutres')) + ' · ' + fmtMoney(x.sub) + (x.ship ? ' + ' + T('port {0}', fmtMoney(x.ship)) : free ? ' · ' + T('port offert') : '');

/**
 * The card that compares buying the list at each supplier, shipping included: the cheapest marker by marker,
 * then every supplier. A line is a button that chooses it.
 * @param {string} mode - the current mode
 * @param {string} one - the supplier of the mode « un seul fournisseur »
 * @returns {string}
 */
function cartCompareHTML(mode, one) {
  const rows = cartCompare(), best = cartPlan('best'); if (!rows.length) return '';
  const line = (on, act, at, name, small, total, tag) => `<button class="rowx${on ? ' on' : ''}" data-act="${act}"${at} aria-pressed="${on}"><span class="lbl">${esc(name)}${tag ? `<em class="best">${tag}</em>` : ''}<small>${small}</small></span><b>${fmtMoney(total)}</b></button>`;
  const each = line(mode === 'best', 'cmode', ' data-v="best"', T('Le moins cher de chaque feutre'), esc(plural(best.groups.length, T('fournisseur'), T('fournisseurs')) + (best.ship ? ' · ' + T('port {0}', fmtMoney(best.ship)) : '')), best.total, '');
  const each1 = rows.map(r => line(mode === 'one' && one === r.s.id, 'cone', ` data-id="${esc(r.s.id)}"`, r.s.n, esc(r.missing ? T('{0} sur {1} feutres', r.n, r.n + r.missing) : cartSupSum(r.n, r, r.s.sp > 0)), r.total, r.best ? T('le moins cher') : '')).join('');
  return `<div class="cardbox ccmp"><div class="rowx"><span class="lbl">${T('Comparer')}<small>${T('Frais de port compris')}</small></span></div>${each}${each1}</div>`;
}

/**
 * One line of a supplier: dot, name, quantity, price, the button that opens the link and « Acheté ».
 * @param {{m: Marker, pr: number, ln: string, sub: number}} l - the line from cartPlan()
 * @returns {string}
 */
function cartSupLineHTML(l) {
  const m = l.m, c = m.color, at = `data-set="${esc(m.set.id)}" data-num="${esc(m.num)}"`;
  const go = l.ln ? `<a class="go" href="${esc(l.ln)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(T('Ouvrir le lien'))}">${ic('link')}</a>` : '';
  return `<div class="li"><span class="dot${c ? ccs(c) : ' unk'}">${numHTML(m.num)}</span><div class="tx"><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><small>${m.o ? `<span class="tg o">${T('Épuisé')}</span>` : ''}${m.q} × ${fmtMoney(l.pr)} = ${fmtMoney(l.sub)}</small>
    <span class="qs"><button class="qb" data-act="cqty" ${at} data-d="-1" aria-label="${T('Acheter un de moins')}"${m.q <= 1 ? ' disabled' : ''}>${ic('minus')}</button><i>${m.q}</i><button class="qb" data-act="cqty" ${at} data-d="1" aria-label="${T('Acheter un de plus')}">${ic('plus')}</button>${go}</span></div>
    <div class="acts"><button class="pillbtn main" data-act="cbought" ${at}>${T('Acheté')}</button></div></div>`;
}

/**
 * The list at its suppliers: for each one its lines, the price of the markers, the shipping and the total, then the
 * markers that no chosen supplier sells at a known price.
 * @param {Object} plan - from cartPlan()
 * @returns {string}
 */
function cartSupHTML(plan) {
  const groups = plan.groups.map(g => {
    const n = g.lines.reduce((a, l) => a + l.m.q, 0), site = g.s.w ? `<a class="chipb" href="${esc(g.s.w)}" target="_blank" rel="noopener noreferrer">${ic('link')}${esc(hostOf(g.s.w))}</a>` : '';
    return `<div class="glabel">${esc(g.s.n)}</div><div class="cmeta">${site}</div>${g.lines.map(cartSupLineHTML).join('')}<div class="gfoot gsup"><span>${esc(cartSupSum(n, g, g.s.sp > 0))}</span><b>${fmtMoney(g.total)}</b></div>`;
  }).join('');
  const none = plan.unpriced.length ? `<div class="glabel">${T('Sans prix')}</div><p class="hint tight">${T('Aucun fournisseur choisi ne vend ces feutres à un prix connu. Ajoute un prix sur leur fiche.')}</p>` + plan.unpriced.map(m => `<div class="li"><span class="dot${m.color ? ccs(m.color) : ' unk'}">${numHTML(m.num)}</span><div class="tx"><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><small>${m.q} ${T('à acheter')}</small></div></div>`).join('') : '';
  return groups + none;
}
