/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The row of colours above the dots of a set: one touch keeps the markers of that colour.
 */

/**
 * The row « Choisis une couleur »: a round button per colour family the set holds; nothing with fewer than two.
 * @param {Layer} L - the product sheet
 * @param {MarkerSet} set - the set shown
 * @returns {string}
 */
function famsHTML(L, set) {
  const fc = famCounts(set), on = L.props.fam, ids = Object.keys(FAM).filter(id => fc[id]);
  if (ids.length < 2) return '';
  const count = id => plural(fc[id], T('feutre'), T('feutres'));
  return `<div class="fams-h"><span>${on ? `<b>${famLabel(on)}</b> · ${count(on)}` : T('Choisis une couleur')}</span>${on ? `<button class="chip" data-act="fam" data-f="">${ic('x')}${T('Toutes les couleurs')}</button>` : ''}</div>
<div class="fams">${ids.map(id => `<button class="famb${ccs(FAM[id])}" data-act="fam" data-f="${id}" aria-pressed="${on === id ? 'true' : 'false'}" aria-label="${esc(famLabel(id) + ', ' + count(id))}">${on === id ? ic('check') : ''}</button>`).join('')}</div>`;
}
