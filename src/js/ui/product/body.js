/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The body of a product sheet: reminder, grid of dots, hints.
 */

/**
 * Body of a product sheet: row of colours, colour reminder, grid of dots and hints.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {?MarkerSet} set - the set shown
 * @returns {string}
 */
function productBody(L, set) {
  if (!set) return `<p class="empty">${T('Ce produit n’a pas encore de coffret.')}</p><div class="pad"><button class="btn" data-act="addset">${T('Ajouter un coffret')}</button></div>`;
  if (!set.list.length) return `<p class="empty">${T('Aucun numéro dans ce coffret.')}${set.errors.length ? '<br>' + T('Non reconnus : ') + esc(set.errors.join(', ')) : ''}</p><div class="pad"><button class="btn" data-act="editset">${T('Définir les numéros')}</button></div>`;
  const t = setStats(set);
  let h = famsHTML(L, set);
  if (t.known < t.total && !L.props.q && L.props.f === 'all' && !L.props.fam) {
    h += `<div class="note"><div><b>${T('{0} / {1} couleurs connues', t.known, t.total)}</b><br><span>${t.known ? T('Les autres pastilles sont grises.') : T('Les pastilles sont grises pour l’instant.')}</span></div><button class="btn sm" data-act="qc">${T('Définir')}</button></div>`;
  }
  const arr = filtered(set, L.props.f, L.props.q, L.props.sort, L.props.fam);
  h += arr.length ? `<div class="grid">${arr.map(dotHTML).join('')}</div>` : `<p class="empty">${T('Aucun feutre ne correspond.')}</p>`;
  if (set.hidden) h += `<p class="hint">${T('{0} (modifiable via ⋯ › Modifier le coffret)', plural(set.hidden, T('numéro masqué'), T('numéros masqués')))}</p>`;
  return h;
}
