/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Markup of a project: one colour row and the « à racheter » card.
 */

/**
 * One colour of a project: the colour read, the marker proposed and the buttons.
 * @param {Object} r - a row of pjRows()
 * @param {boolean} hl - highlighted
 * @returns {string}
 */
function pjRowHTML(r, hl) {
  const u = r.use, m = u && u.m;
  const dot = m ? dotHTML(m) : `<span class="dot unk">–</span>`;
  const l1 = m ? `${esc(m.set.product.brand)} ${esc(m.num)}` : T('Aucun feutre assez proche');
  const l2 = m ? `${m.o ? `<span class="tg o">${T('Épuisé')}</span>` : ''}${isGlit(m) ? `<span class="tg">${T('Pailleté')}</span>` : ''}${esc(photoWord(u.d, r.exact))} · ${esc(T('coffret'))} ${esc(setShort(m.set))}` : T('Rien en stock qui ressemble à cette couleur.');
  const src = r.exact ? T('Couleur exacte lue sur l’image') : T('Couleur lue sur la photo (approximative)');
  const warn = r.conf === 'close' ? `<div class="pj-warn">${ic('alert')}<span>${T('Hésitation : le n° {0} est presque aussi proche.', esc(r.alt.m.num))}</span><button class="pillbtn" data-act="pjcmp" data-i="${r.i}">${T('Comparer')}</button></div>` : '';
  const miss = r.miss ? `<div class="pj-miss"><i class="mini${ccs(r.miss.m.color)}"></i><span>${T('Le plus proche, le n° {0}, est épuisé.', esc(r.miss.m.num))}</span></div>` : '';
  return `<div class="pjr${hl ? ' hl' : ''}" data-i="${r.i}"><div class="pj-line">${r.n ? `<b class="pj-no">${r.n}</b>` : ''}<span class="pj-src${ccs(r.hex)}" title="${esc(src)}"></span>${pjSizeChip(r)}<span class="pj-ar">${ic('next')}</span><div class="pj-dot">${dot}</div>
    <div class="pj-tx"><b>${l1}</b><small>${l2}</small></div>
    <button class="ibtn s" data-act="pjalt" data-i="${r.i}" aria-label="${esc(T('Choisir un autre feutre'))}">${ic('swap')}</button><button class="ibtn s" data-act="pjrm" data-i="${r.i}" aria-label="${esc(T('Retirer cette couleur'))}">${ic('x')}</button></div>${miss}${warn}</div>`;
}

/**
 * The « à racheter pour ce projet » card (or « tout est en stock »), and under it the way to « Quoi acheter ».
 * @param {Array} rows - rows from pjRows()
 * @returns {string}
 */
const pjCartHTML = rows => pjStockHTML(rows) + pjGapHTML(rows);

/**
 * The « à racheter pour ce projet » card (or « tout est en stock »).
 * @param {Array} rows - rows from pjRows()
 * @returns {string}
 */
function pjStockHTML(rows) {
  if (!rows.length) return '';
  const need = pjNeeds(rows);
  if (!need.length) return `<div class="cardbox pj-cart"><div class="rowx"><span class="ico res">${ic('check')}</span><span class="lbl">${T('Tout est en stock')}<small>${T('Tu as de quoi colorier cette page.')}</small></span></div></div>`;
  const n = pjPending(rows).length, all = plural(need.length, T('feutre'), T('feutres'));
  const put = n ? `<button class="pillbtn main" data-act="pjtobuy">${T('Mettre {0} à racheter', plural(n, T('feutre épuisé'), T('feutres épuisés')))}</button>` : '';
  return `<div class="cardbox pj-cart"><div class="rowx"><span class="ico buy">${ic('bag')}</span><span class="lbl">${T('À racheter pour ce projet')}<small>${n ? T('{0} · {1} pas encore dans ta liste de courses', all, n) : T('{0} · déjà dans ta liste de courses', all)}</small></span></div>
    <div class="pj-need">${need.map(m => `<div class="nb">${dotHTML(m)}<small>${esc(m.set.product.brand)}</small></div>`).join('')}</div>
    <div class="pj-btns">${put}<button class="pillbtn${n ? '' : ' main'}" data-act="pjcopy">${T('Copier la liste')}</button><button class="pillbtn" data-act="pjlist">${T('Ouvrir ma liste de courses')}</button></div></div>`;
}
