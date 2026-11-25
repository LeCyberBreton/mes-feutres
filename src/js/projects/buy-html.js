/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Markup of « Quoi acheter » : the card of the project, the sets to buy and the colours nothing covers.
 */

/**
 * The card of the project sheet that leads to « Quoi acheter » when some colours have no good marker.
 * @param {Array<Object>} rows - rows from pjRows()
 * @returns {string} nothing when every colour is covered
 */
function pjGapHTML(rows) {
  const gaps = pjGaps(rows), n = gaps.length;
  if (!n) return '';
  const num = plural(n, T('couleur'), T('couleurs')), line = gaps.every(r => r.exact) ? T('{0} sans feutre très proche dans ta collection', num) : T('{0} sans feutre assez proche dans ta collection', num);
  return `<div class="cardbox pj-cart"><div class="rowx"><span class="ico find">${ic('search')}</span><span class="lbl">${T('Quoi acheter ?')}<small>${line}</small></span></div>
    <div class="pj-btns"><button class="pillbtn main" data-act="pjbuy">${T('Voir les coffrets qui aident')}</button></div></div>`;
}

/**
 * One colour covered by a set to buy: the colour read, then the marker of that set and how close it is.
 * @param {{r: Object, m: Marker, d: number}} h - a hit of pjBuyPlan()
 * @returns {string}
 */
const pjHitHTML = h => `<div class="nb"><i class="mini lg${ccs(h.r.hex)}"></i>${dotHTML(h.m, 'gbuy')}<em>${esc(photoWord(h.d, h.r.exact))}</em></div>`;

/**
 * A set to buy: what it is, how many open colours it covers with which markers, and the buttons (on the list, or already mine).
 * @param {{set: MarkerSet, hits: Array}} pk - a pick of pjBuyPlan()
 * @param {number} total - how many colours are open
 * @returns {string}
 */
function pjPickHTML(pk, total) {
  const s = pk.set, P = s.product, on = inWish(s.id), sid = esc(s.id);
  return `<div class="bp-card"><div class="li">${stripHTML(s, 5)}<div class="tx"><b>${esc(P.brand + ' · ' + s.name)}</b><small>${esc(P.name + ' · ' + kindLabel(P.kind))}</small><small>${T('Couvre {0} sur {1}', plural(pk.hits.length, T('couleur'), T('couleurs')), total)}</small></div></div>
    <div class="nrow">${pk.hits.map(pjHitHTML).join('')}</div>
    <div class="pj-btns"><button class="pillbtn${on ? '' : ' main'}" data-act="bpwish" data-set="${sid}">${on ? T('Sur ma liste de courses') : T('Ajouter à la liste de courses')}</button><button class="pillbtn" data-act="gorest" data-set="${sid}">${T('Je l’ai')}</button></div></div>`;
}

/**
 * The whole sheet « Quoi acheter » : the sets to buy, one card each, then the colours that no set of the catalogue covers.
 * @param {Object} plan - from pjBuyPlan()
 * @param {string[]} kinds - the kinds of marker of the project
 * @returns {string}
 */
function pjBuyHTML(plan, kinds) {
  if (!plan.gaps.length) return `<p class="empty">${T('Chaque couleur de ce coloriage a un feutre assez proche dans ta collection : rien à acheter pour le couvrir.')}</p>`;
  const any = goneSets().some(s => !s.custom && (!kinds.length || kinds.includes(s.product.kind)));
  const note = !any ? `<p class="hint">${T('Je n’ai aucun coffret à te proposer : le catalogue ne contient que des coffrets déjà dans ta collection. Si tu n’en as pas certains, supprime-les (⋯ › Supprimer ce coffret) : ils seront proposés ici.')}</p>`
    : !plan.picks.length ? `<p class="hint">${T('Aucun coffret du catalogue ne couvre ces couleurs.')}</p>` : '';
  const left = plan.picks.length && plan.left.length || !plan.picks.length && any ? `<div class="bp-left"><h4>${T('Sans solution dans le catalogue')}</h4><div class="nrow">${plan.left.map(r => `<div class="nb"><i class="mini lg${ccs(r.hex)}"></i></div>`).join('')}</div></div>` : '';
  return plan.picks.map(pk => pjPickHTML(pk, plan.gaps.length)).join('') + note + left + `<p class="hint tight">${T('Un feutre est compté quand il est « proche » de la couleur lue (« très proche » pour une couleur exacte).')}</p>`;
}
