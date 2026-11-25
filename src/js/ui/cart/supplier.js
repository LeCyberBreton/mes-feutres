/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list by supplier: the choice of how to read it, the comparison of the suppliers and the
 * lines of each supplier with its subtotal and its shipping.
 */

/**
 * The three ways to read the list (the second one covers « Le moins cher » and « Meilleur total »), and a way
 * to add suppliers when there are none.
 * @param {string} mode - the current one: "set", "best", "opt" or "one"
 * @returns {string}
 */
function cartModeHTML(mode) {
  if (!supList().length) return `<div class="cardbox"><button class="rowx" data-act="supmanage"><span class="lbl">${T('Comparer des fournisseurs')}<small>${T('Ajoute-les avec leurs prix et leurs frais de port : la liste dit où acheter le moins cher.')}</small></span><span class="chev">${ic('next')}</span></button></div>`;
  return `<div class="cmode">${pjSeg('cmode', mode === 'opt' ? 'best' : mode, [['set', T('Par coffret')], ['best', T('Par fournisseurs')], ['one', T('Un fournisseur')]])}</div>`;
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
 * The options of the comparison: the cheapest marker by marker, the best total, and each supplier alone.
 * @param {string} mode - the current mode
 * @param {string} one - the supplier of the mode « un seul fournisseur »
 * @returns {Array<Object>} {on, at, name, small, total, tag, missing}
 */
function cartOptions(mode, one) {
  const best = cartPlan('best'), opt = cartPlan('opt'), rows = cartCompare(), ps = n => plural(n, T('fournisseur'), T('fournisseurs'));
  const sum = p => ps(p.groups.length) + (p.ship ? ' · ' + T('port {0}', fmtMoney(p.ship)) : '');
  const out = [
    { on: mode === 'best', at: ' data-act="cmode" data-v="best"', name: T('Le moins cher de chaque feutre'), small: sum(best), total: best.total, missing: best.unpriced.length },
    { on: mode === 'opt', at: ' data-act="cmode" data-v="opt"', name: T('Meilleur total, port compris'), small: sum(opt) + (supList().length > 8 ? ' · ' + T('8 fournisseurs essayés') : ''), total: opt.total, missing: opt.unpriced.length }]
    .concat(rows.map(r => ({ on: mode === 'one' && one === r.s.id, at: ` data-act="cone" data-id="${esc(r.s.id)}"`, name: r.s.n, small: r.missing ? T('{0} sur {1} feutres', r.n, r.n + r.missing) : cartSupSum(r.n, r, r.s.sp > 0), total: r.total, missing: r.missing })));
  const full = out.filter(o => !o.missing), low = full.length > 1 ? Math.min(...full.map(o => o.total)) : -1;
  return out.map(o => Object.assign(o, { tag: !o.missing && o.total === low ? T('le moins cher') : '' }));
}

/**
 * The card that compares buying the list at each supplier, shipping included. Closed it is one line with the
 * current choice and its total; open, every option is a button that chooses it.
 * @param {string} mode - the current mode
 * @param {string} one - the supplier of the mode « un seul fournisseur »
 * @param {boolean} open - the options are shown
 * @returns {string}
 */
function cartCompareHTML(mode, one, open) {
  const opts = cartOptions(mode, one); if (opts.length < 3) return '';
  const cur = opts.find(o => o.on), head = `<button class="rowx" data-act="ccmp" aria-expanded="${open}"><span class="lbl">${T('Comparer les fournisseurs')}<small>${esc(cur ? cur.name + ' · ' + fmtMoney(cur.total) : T('Choisis une solution'))}</small></span><span class="chev${open ? ' up' : ''}">${ic('caret')}</span></button>`;
  const rows = opts.map(o => `<button class="rowx${o.on ? ' on' : ''}"${o.at} aria-pressed="${o.on}"><span class="lbl">${esc(o.name)}${o.tag ? `<em class="best">${o.tag}</em>` : ''}<small>${esc(o.small)}</small></span><b>${fmtMoney(o.total)}</b></button>`).join('');
  return `<div class="cardbox ccmp">${head}${open ? `<div class="ccmp-b"><p class="hint tight">${T('Frais de port compris')}</p>${rows}</div>` : ''}</div>`;
}

/**
 * One line of a supplier: dot, name, quantity, price, the buttons that open the link and change the supplier, and « Acheté ».
 * @param {{m: Marker, pr: number, ln: string, sub: number, many: boolean}} l - the line from cartPlan()
 * @param {boolean} move - the supplier of a marker can be changed (list by supplier, not one supplier)
 * @returns {string}
 */
function cartSupLineHTML(l, move) {
  const m = l.m, c = m.color, at = `data-set="${esc(m.set.id)}" data-num="${esc(m.num)}"`;
  const go = l.ln ? `<a class="go" href="${esc(l.ln)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(T('Ouvrir le lien'))}">${ic('link')}</a>` : '';
  const mv = move && l.many ? `<button class="go" data-act="cmove" ${at} aria-label="${esc(T('Changer de fournisseur'))}">${ic('swap')}</button>` : '';
  return `<div class="li"><span class="dot${c ? ccs(c) : ' unk'}">${numHTML(m.num)}</span><div class="tx"><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><small>${m.o ? `<span class="tg o">${T('Épuisé')}</span>` : ''}${m.q} × ${fmtMoney(l.pr)} = ${fmtMoney(l.sub)}</small>
    <span class="qs"><button class="qb" data-act="cqty" ${at} data-d="-1" aria-label="${T('Acheter un de moins')}"${m.q <= 1 ? ' disabled' : ''}>${ic('minus')}</button><i>${m.q}</i><button class="qb" data-act="cqty" ${at} data-d="1" aria-label="${T('Acheter un de plus')}">${ic('plus')}</button>${go}${mv}</span></div>
    <div class="acts"><button class="pillbtn main" data-act="cbought" ${at}>${T('Acheté')}</button></div></div>`;
}

/**
 * The list at its suppliers: for each one its lines, the price of the markers, the shipping and the total, the
 * buttons « Tout acheté » and « Copier », then the markers that no chosen supplier sells at a known price.
 * @param {Object} plan - from cartPlan()
 * @param {string} mode - the mode of the list
 * @returns {string}
 */
function cartSupHTML(plan, mode) {
  const groups = plan.groups.map(g => {
    const n = g.lines.reduce((a, l) => a + l.m.q, 0), id = esc(g.s.id), site = g.s.w ? `<a class="chipb" href="${esc(g.s.w)}" target="_blank" rel="noopener noreferrer">${ic('link')}${esc(hostOf(g.s.w))}</a>` : '';
    const acts = `<span class="gbt"><button class="pillbtn" data-act="cgcopy" data-id="${id}">${T('Copier')}</button><button class="pillbtn main" data-act="cgbought" data-id="${id}">${T('Tout acheté')}</button></span>`;
    return `<div class="glabel">${esc(g.s.n)}</div><div class="cmeta">${site}</div>${g.lines.map(l => cartSupLineHTML(l, mode === 'best')).join('')}<div class="gfoot gsup"><span class="gs">${esc(cartSupSum(n, g, g.s.sp > 0))}</span><b>${fmtMoney(g.total)}</b>${acts}</div>`;
  }).join('');
  const none = plan.unpriced.length ? `<div class="glabel">${T('Sans prix')}</div><p class="hint tight">${T('Aucun fournisseur choisi ne vend ces feutres à un prix connu. Ajoute un prix sur leur fiche.')}</p>` + plan.unpriced.map(m => `<div class="li"><span class="dot${m.color ? ccs(m.color) : ' unk'}">${numHTML(m.num)}</span><div class="tx"><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><small>${m.q} ${T('à acheter')}</small></div></div>`).join('') : '';
  return groups + none;
}
