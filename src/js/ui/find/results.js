/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The list of closest markers to the chosen colour.
 */

/**
 * Fills the list of the markers closest to the chosen colour.
 * @param {Layer} L - the sheet (layer) the function works on
 */
function findResults(L) {
  const hex = L.props.hex, view = pjSeg('fview', L.props.view || 'list', [['list', T('Les plus proches')], ['range', T('Par gamme')]]);
  if (!isHex(hex)) { setR(L.el, 'fres', `<p class="hint tight">${T('Choisis une couleur plus bas (palette, réglage fin ou photo) : les feutres les plus proches s’afficheront ici.')}</p>`); return; }
  if (L.props.view === 'range') { setR(L.el, 'fres', `<div class="rg-ctl">${view}</div>` + findRangeHTML(L)); return; }
  const stock = !!L.props.stock, n = L.props.n || 10, all = nearest(hex, { stock, skip: L.props.skip, n: 40 });
  const cell = x => `<div class="nb">${dotHTML(x.m)}<small>${esc(x.m.set.product.brand)}</small><em>${esc(closeWord(x.d))}</em></div>`;
  const plus = all.length > n && n < 40 ? `<button class="nb nmore" data-act="fmore" aria-label="${T('Voir plus de feutres ›')}"><span>${ic('plus')}</span><small>${T('Plus')}</small></button>` : '';
  setR(L.el, 'fres', `<div class="rg-ctl">${view}</div><div class="fhead"><h4>${T('Les plus proches')}</h4><button class="chip sm${stock ? ' on' : ''}" data-act="fstock" aria-pressed="${stock ? 'true' : 'false'}">${stock ? ic('check') : ''}${T('Seulement ceux que j’ai')}</button></div>` +
    (all.length ? `<div class="nrow fres">${all.slice(0, n).map(cell).join('')}${plus}</div>` : `<p class="hint tight">${T('Aucun feutre à proposer.')}</p>`));
}
