/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Search results on the home screen (products, then markers).
 */

/**
 * Home search results: matching products, then matching markers by set. A text that starts with a brand or a
 * product (« GuangNa 612 ») looks for the rest in that product only.
 * @param {string} qn - the search text, folded
 * @returns {string}
 */
function searchHTML(qn) {
  const prods = M.prods.filter(P => fold(P.brand + ' ' + P.name + ' ' + P.sets.map(s => s.name + ' ' + s.tag).join(' ')).includes(qn));
  let h = prods.length ? brandsHTML(prods) : '';
  let found = 0, grp = '';
  for (const P of M.prods) for (const s of P.sets) {
    const rest = searchRest(P, ui.hq), arr = rest === '' ? [] : filtered(s, 'all', rest === null ? ui.hq : rest, 'num');
    if (!arr.length) continue;
    found += arr.length;
    grp += `<div class="glabel">${esc(P.brand)} <small>${esc(setFull(s))} · ${plural(arr.length, T('résultat'), T('résultats'))}</small></div><div class="grid sm">${arr.slice(0, 20).map(dotHTML).join('')}</div>` +
      (arr.length > 20 ? `<button class="more" data-act="prod" data-pid="${esc(P.id)}" data-sid="${esc(s.id)}" data-q="1">${T('Voir les {0} résultats ›', arr.length)}</button>` : '');
  }
  if (grp) h += `<h4 class="sec">${T('Feutres')}</h4>` + grp;
  return h || `<p class="empty">${T('Aucun résultat.')}</p>`;
}
