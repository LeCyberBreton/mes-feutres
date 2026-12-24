/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Markup of the shopping list: one item, one group, the footer with the total.
 */

/**
 * The quantity buttons of a line of the list, what comes after them (a price, links) and the × that takes the marker
 * off the list.
 * @param {Marker} m - the marker, with its quantity (m.q)
 * @param {string} at - its data-set and data-num attributes
 * @param {string} [mid] - markup between the quantity and the ×
 * @returns {string}
 */
const cartQtyHTML = (m, at, mid) => `<span class="qs"><button class="qb" data-act="cqty" ${at} data-d="-1" aria-label="${T('Acheter un de moins')}"${m.q <= 1 ? ' disabled' : ''}>${ic('minus')}</button><i>${m.q}</i><button class="qb" data-act="cqty" ${at} data-d="1" aria-label="${T('Acheter un de plus')}">${ic('plus')}</button>${mid || ''}<button class="qb rm" data-act="cunbuy" ${at} aria-label="${T('Retirer de la liste')}">${ic('x')}</button></span>`;

/**
 * A marker of the list by supplier that no chosen supplier sells at a known price: its quantity, a button that opens its
 * card to give it a price, the × and « Acheté ».
 * @param {Marker} m - the marker, with its quantity (m.q)
 * @returns {string}
 */
function cartUnpricedHTML(m) {
  const at = `data-set="${esc(m.set.id)}" data-num="${esc(m.num)}"`;
  return `<div class="li"><span class="dot${m.color ? ccs(m.color) : ' unk'}">${numHTML(m.num)}</span><div class="tx"><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><small>${m.o ? `<span class="tg o">${T('Épuisé')}</span>` : ''}<button class="chipb dim" data-act="mk" data-more="1" ${at}>${ic('plus')}${T('Ajouter un prix')}</button></small>${cartQtyHTML(m, at)}</div>
    <div class="acts"><button class="pillbtn main" data-act="cbought" ${at}>${T('Acheté')}</button></div></div>`;
}

/**
 * One marker of the shopping list: dot, tags, quantity buttons and the « Acheté » button.
 * @param {Object} g - its group (see cartGroups)
 * @param {Marker} m - the marker (see mInfo)
 * @returns {string}
 */
function cartItemHTML(g, m) {
  const c = m.color, sid = esc(g.s.id), num = esc(m.num), at = `data-set="${sid}" data-num="${num}"`;
  const qs = cartQtyHTML(m, at, g.pr ? `<em>${fmtMoney(r2(g.pr * m.q))}</em>` : '');
  return `<div class="li"><span class="dot${c ? ccs(c) : ' unk'}">${numHTML(m.num)}</span>
    <div class="tx"><b>${esc(g.P.brand)} ${esc(m.num)}</b><small>${m.o ? `<span class="tg o">${T('Épuisé')}</span>` : ''}${m.b ? `<span class="tg b">${T('Plus tard')}</span>` : ''}</small>${qs}</div>
    <div class="acts"><button class="pillbtn main" data-act="cbought" ${at}>${T('Acheté')}</button></div></div>`;
}

/**
 * One set of the shopping list: heading, price and link chips, items and group footer.
 * @param {Object} g - the group (see cartGroups)
 * @returns {string}
 */
function cartGroupHTML(g) {
  const sid = esc(g.s.id);
  const meta = (g.pr
    ? `<button class="chipb" data-act="cprice" data-set="${sid}">${ic('edit')}${T('{0} le feutre', fmtMoney(g.pr))}</button>`
    : `<button class="chipb dim" data-act="cprice" data-set="${sid}">${ic('plus')}${T('Prix et lien')}</button>`) +
    (g.ln ? `<a class="chipb" href="${esc(g.ln)}" target="_blank" rel="noopener noreferrer">${ic('link')}${esc(hostOf(g.ln))}</a>` : '');
  const foot = g.arr.length > 1
    ? `<div class="gfoot"><span>${plural(g.q, T('feutre'), T('feutres'))}${g.sub ? ' · ' + fmtMoney(g.sub) : ''}</span><button class="pillbtn" data-act="cboughtall" data-set="${sid}">${T('Tout acheté')}</button></div>` : '';
  return `<div class="glabel">${esc(g.P.brand)} <small>${esc(g.P.name)} · ${esc(setFull(g.s))}</small></div><div class="cmeta">${meta}</div>` + g.arr.map(m => cartItemHTML(g, m)).join('') + foot;
}

/**
 * Footer of the shopping list: estimated total and the share / copy buttons.
 * @param {Object} t - cartTotals(), or {priced, unpriced, total, ship, unit: "m", det} for a list read by supplier (det: the total of each supplier)
 * @returns {string}
 */
function cartFootHTML(t) {
  const share = typeof navigator.share === 'function', unit = t.unit === 'm' ? [T('feutre'), T('feutres')] : [T('coffret'), T('coffrets')];
  const note = [t.ship ? T('dont {0} de port', fmtMoney(t.ship)) : '', t.unpriced ? T('hors {0} sans prix', plural(t.unpriced, unit[0], unit[1])) : ''].filter(Boolean).join(' · ');
  return (t.priced ? `<div class="ctot"><span>${T('Total estimé')}${note ? `<small>${note}</small>` : ''}${t.det ? `<small>${esc(t.det)}</small>` : ''}</span><b>${fmtMoney(t.total)}</b></div>`
    : `<div class="ctot dim"><span>${T('Total estimé')}<small>${T('Ajoute un prix pour le calculer')}</small></span><b>–</b></div>`) +
    `<div class="crow">${share ? `<button class="btn" data-act="cshare">${T('Partager')}</button>` : ''}<button class="btn ghost" data-act="ccopy">${share ? T('Copier') : T('Copier la liste')}</button></div>`;
}
