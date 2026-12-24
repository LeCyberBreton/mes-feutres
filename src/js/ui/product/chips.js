/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The filter chips of a product sheet.
 */

/**
 * The filter chips of a product sheet (a filter that no longer applies is reset); none for a set without numbers.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {?MarkerSet} set - the set shown
 * @returns {string}
 */
function chipsHTML(L, set) {
  const t = set ? setStats(set) : { total: 0, out: 0, res: 0, buy: 0, known: 0, fav: 0, note: 0 };
  if (!t.total) return '';                                 /* an empty set has nothing to filter */
  if (L.props.f === 'buy' && !t.buy) L.props.f = 'all';
  if (L.props.f === 'fav' && !t.fav) L.props.f = 'all';
  if (L.props.f === 'note' && !t.note) L.props.f = 'all';
  if (L.props.fam && !(set && famCounts(set)[L.props.fam])) L.props.fam = '';
  if (L.props.f === 'nocol' && t.known >= t.total) L.props.f = 'all';
  const defs = [['all', T('Tous'), t.total], ['out', T('Épuisés'), t.out], ['res', T('En réserve'), t.res]];
  if (t.buy) defs.push(['buy', T('À acheter'), t.buy]);
  if (t.fav) defs.push(['fav', ic('star', 'fill') + T('Favoris'), t.fav]);
  if (t.note) defs.push(['note', T('Avec note'), t.note]);
  if (t.known < t.total) defs.push(['nocol', T('Sans couleur'), t.total - t.known]);
  const fam = L.props.fam;
  return defs.map(([k, l, n]) => `<button class="chip${L.props.f === k ? ' on' : ''}" data-act="filt" data-f="${k}">${l} <em>${n}</em></button>`).join('') +
    (t.known ? `<button class="chip${fam ? ' on' : ''}" data-act="fam">${fam ? `<i class="mdot s${ccs(FAM[fam])}"></i>${famLabel(fam)}` : T('Couleur')}${ic('caret')}</button>` : '') +
    `<button class="chip ghost${L.props.sort === 'hue' ? ' on' : ''}" data-act="sort">${ic('palette')}${T('Teinte')}</button>`;
}
