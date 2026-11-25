/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the épuisé markers of the page and the shopping list.
 */

/**
 * The markers of the page that are épuisé and not yet on the shopping list.
 * @param {Object} p - the props of the sheet
 * @returns {Marker[]}
 */
const paMissing = p => p.res.palette.map(e => markerByKey(e.id)).filter(m => m && m.o && !m.b);

/**
 * The button that puts the missing markers on the shopping list; nothing when none is missing.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
const paCartHTML = p => { const n = paMissing(p).length; return n ? `<div class="pad"><button class="btn ghost" data-act="pacart">${T('Mettre {0} à racheter', plural(n, T('feutre épuisé'), T('feutres épuisés')))}</button></div>` : ''; };

/**
 * Puts the épuisé markers of the page on the shopping list, in one change that can be undone.
 * @param {Layer} L - the sheet
 */
function paCart(L) {
  const list = paMissing(L.props); if (!list.length) return;
  const p = {}; for (const m of list) applyPatch(p, stockPart(m.key, m.r, m.o, 1));
  changeU(p, plural(list.length, T('feutre mis à racheter'), T('feutres mis à racheter'))); KINDS.pa.update(L);
}
