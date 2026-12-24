/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Plus d'options » of the A4 page: ranges and the mode « Par taille », orientation, mystery cut,
 * markers in stock only, and back to the default settings; folded, one line says what they are.
 */

/**
 * What the folded options are set to, in a few words.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paMoreSum(p) {
  const ori = { auto: T('Orientation auto'), port: T('Portrait'), land: T('Paysage') }[p.orient] || T('Orientation auto');
  const a = [ori, p.cell ? T('mystère {0} mm', p.cell) : T('sans mystère'), p.stock ? T('feutres en réserve') : T('épuisés compris')];
  if (pjKinds().length >= 2) a.push(p.kinds.map(kindLabel).join(' + ') + (paSizeOn(p) ? ' · ' + T('par taille') : ''));
  return a.join(' · ');
}

/**
 * The folded options: a button with the summary, and when it is open, every other setting.
 * @param {Object} p - the props of the sheet (more: open)
 * @returns {string}
 */
function paMoreHTML(p) {
  const head = `<button class="pa-more" data-act="pamore" aria-expanded="${!!p.more}">${ic('sliders')}<span class="lbl">${T('Plus d’options')}<small>${esc(paMoreSum(p))}</small></span>${ic('caret')}</button>`;
  if (!p.more) return `<div class="cardbox pa-mo">${head}</div>`;
  const on = p.stock ? 'true' : 'false';
  return `<div class="cardbox pa-mo open">${head}</div>` + paGammesHTML(p) +
    paRow(T('Orientation'), pjSeg('paori', p.orient, [['auto', T('Auto')], ['port', T('Portrait')], ['land', T('Paysage')]])) +
    paRow(T('Coloriage mystère (cellules en mm)'), pjSeg('pacell', String(p.cell || 0), [['0', T('Non')]].concat(PA_CELLS.map(n => [String(n), String(n)])))) +
    (p.cell ? paRow('', `<small class="pa-tip">${T('Chaque zone est découpée en cellules de cette taille : le dessin ne se devine qu’une fois colorié.')}</small>`) : '') +
    `<div class="cardbox"><div class="rowx"><span class="lbl">${T('Seulement mes feutres en réserve')}<small>${T('Sinon, les feutres épuisés peuvent aussi servir')}</small></span>
      <button class="sw" role="switch" aria-checked="${on}" aria-label="${T('Seulement mes feutres en réserve')}" data-act="pastock"></button></div></div>` +
    `<div class="pad"><button class="btn ghost" data-act="padefault">${ic('refresh')}${T('Réglages par défaut')}</button></div>`;
}

Object.assign(ACT, {
  /** Opens or folds « Plus d'options ». */
  pamore(t, L) { L.props.more = !L.props.more; KINDS.pa.update(L); },
  /** Back to the settings of a first page (and forgets the ones kept on this device). */
  padefault(t, L) { paPrefClear(); Object.assign(L.props, PA_OPT, { kinds: paStartKinds(), sm: '', bg: '', touch: !!pjStartExtra().pa }); KINDS.pa.update(L); toast(T('Réglages par défaut')); }
});
