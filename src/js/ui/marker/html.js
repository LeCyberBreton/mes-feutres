/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The marker card: what is always shown (colour, stock, « Je ne l'ai plus », « À acheter ») and the rows under « Plus ».
 */

/**
 * The top of the card: back, the marker in large, the name of its colour, where it is, its note when there is one.
 * @param {Marker} m - the marker (see mInfo)
 * @returns {string}
 */
function mkTopHTML(m) {
  const P = m.set.product, c = m.color;
  return `<div class="mk-back"><button class="btn ghost sm" data-act="close">${ic('back')}${T('Retour')}</button></div>
    <div class="mk-top"><span class="dot${c ? ccs(c) : ' unk'}${m.o ? ' out' : ''}">${numHTML(m.num)}</span>
      <h3>${c ? esc(colorName(c)) : T('Sans couleur')}${m.fav ? ic('star', 'fill') : ''}</h3>
      <p>${m.o ? `<span class="tag">${T('Épuisé')}</span>` : ''}${esc(P.brand)} ${esc(m.num)} · ${T('coffret {0}', esc(setShort(m.set)))}</p>${m.note ? `<p class="mk-note">${esc(m.note)}</p>` : ''}</div>`;
}

/**
 * The stock with its − and +, « Je ne l'ai plus » and « À acheter ».
 * @param {Marker} m - the marker
 * @returns {string}
 */
function mkMainHTML(m) {
  return `<div class="mk-stock"><span id="mk-res">${T('En réserve')}</span>
      <div class="stepper big" role="group" aria-labelledby="mk-res"><button data-act="adj" data-d="-1" aria-label="${T('Retirer un feutre de la réserve')}"${m.r < 1 ? ' disabled' : ''}>${ic('minus')}</button><output>${m.r}</output><button data-act="adj" data-d="1" aria-label="${T('Ajouter un feutre à la réserve')}"${m.r > 98 ? ' disabled' : ''}>${ic('plus')}</button></div></div>
    <div class="mk-acts">${m.o ? `<button class="btn teal" data-act="unout">${T('Je l’ai de nouveau')}</button>` : `<button class="btn out" data-act="out">${T('Je ne l’ai plus')}</button>`}
      <button class="btn line" data-act="buy" aria-pressed="${m.b ? 'true' : 'false'}">${ic(m.b ? 'check' : 'bag')}${T('À acheter')}</button></div>`;
}

/**
 * The button « Plus », which unfolds and folds the rest of the card.
 * @param {boolean} more - whether the rest is shown
 * @returns {string}
 */
const mkMoreHTML = more => `<div class="pad"><button class="btn line" data-act="mkmore" aria-expanded="${more ? 'true' : 'false'}">${more ? T('Moins') : T('Plus : note, prix, favori…')}${ic('caret')}</button></div>`;

/**
 * The first rows under « Plus »: favourite and colour.
 * @param {Marker} m - the marker
 * @returns {string}
 */
function mkRowsHTML(m) {
  const set = m.set, c = m.color;
  const src = isHex(S.c[m.key]) ? T('Modifiée par toi') : (set.colors[m.num] ? (set.est.has(m.num) ? T('Couleur estimée — à vérifier') : (set.src || T('Couleur relevée à l’écran (approx.)'))) : T('Non définie — touche pour choisir'));
  return `<div class="cardbox"><div class="rowx"><span class="ico fav">${ic('star', m.fav ? 'fill' : '')}</span><span class="lbl">${T('Favori')}</span>
        <button class="sw" role="switch" aria-checked="${m.fav ? 'true' : 'false'}" aria-label="${T('Favori')}" data-act="fav"></button></div>
      <button class="rowx" data-act="color"><span class="ico sw8${ccs(c)}"></span><span class="lbl">${T('Couleur')}<small>${esc(src)}</small></span><span class="chev">${ic('next')}</span></button></div>`;
}
