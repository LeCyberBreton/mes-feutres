/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The sets to buy in the shopping list: one line per set, with its link and the « Acheté » button.
 */

/**
 * One set to buy: its colours, its name, the shop link (if any) and the buttons.
 * @param {MarkerSet} s - a set from wishSets()
 * @returns {string}
 */
function cartWishRowHTML(s) {
  const sid = esc(s.id), P = s.product, ln = kLink(s.id);
  const link = ln ? `<a class="chipb" href="${esc(ln)}" target="_blank" rel="noopener noreferrer">${ic('link')}${esc(hostOf(ln))}</a>` : '';
  return `<div class="li">${stripHTML(s, 5)}<div class="tx"><b>${esc(P.brand + ' · ' + s.name)}</b><small>${esc(P.name + ' · ' + kindLabel(P.kind))}</small>
    <div class="cmeta wish">${link}<button class="chipb dim" data-act="wlink" data-set="${sid}">${ic(ln ? 'edit' : 'plus')}${ln ? T('Modifier le lien') : T('Lien d’achat')}</button><button class="chipb dim" data-act="bpwish" data-set="${sid}">${ic('x')}${T('Retirer')}</button></div></div>
    <div class="acts"><button class="pillbtn main" data-act="wbought" data-set="${sid}">${T('Acheté')}</button></div></div>`;
}

/**
 * The group « Coffrets à acheter » of the shopping list.
 * @param {MarkerSet[]} ws - the sets to buy (wishSets())
 * @returns {string} nothing when there is none
 */
const cartWishHTML = ws => ws.length ? `<div class="glabel">${T('Coffrets à acheter')} <small>${ws.length}</small></div>${ws.map(cartWishRowHTML).join('')}` : '';
