/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The mark and the word-mark of the home screen title, and the two-section switch under it.
 */

/**
 * The small mark: a grid of colour dots and a marker, drawn to echo the app icon. Colours come from the
 * style sheet (classes d1 to d6, pen, tip), so that every theme can paint it.
 * @returns {string}
 */
const brandMark = () => `<svg class="bm" viewBox="0 0 44 44" aria-hidden="true"><rect class="bm-bg" x="1" y="1" width="42" height="42" rx="12"/>` +
  [[12, 12], [22, 12], [32, 12], [12, 22], [22, 22], [12, 32]].map((p, i) => `<circle class="d${i + 1}" cx="${p[0]}" cy="${p[1]}" r="4"/>`).join('') +
  `<path class="pen" d="M36 22 26 33"/><path class="tip" d="M26 33 24 36"/></svg>`;

/**
 * The title: the mark, « Mes » in a light weight, « feutres » in a bold one, and a marker stroke under both.
 * @returns {string}
 */
const brandTitle = () => `<div class="title">${brandMark()}<div class="wm"><h1><span class="w1">${T('Mes')}</span> <span class="w2">${T('feutres')}</span></h1><i class="stroke"></i></div></div>`;

/**
 * The switch between the two sections of the home screen, with the number of items of each: a plain number (not a
 * badge, which would read like the number of markers to buy), named in full for screen readers.
 * @param {string} tab - « col » or « pro »
 * @param {number} nCol - number of products
 * @param {number} nPro - number of projects
 * @returns {string}
 */
function segHTML(tab, nCol, nPro) {
  const b = (k, label, n, what) => `<button class="seg-b" data-act="tab" data-k="${k}" aria-pressed="${tab === k}" aria-label="${esc(label + ', ' + what)}">${label}<span class="seg-n" aria-hidden="true">${n}</span></button>`;
  return `<div class="seg" role="group" aria-label="${esc(T('Affichage'))}">${b('col', T('Collection'), nCol, plural(nCol, T('produit'), T('produits')))}${b('pro', T('Projets'), nPro, plural(nPro, T('projet'), T('projets')))}</div>`;
}

/**
 * The section that is shown: the search always shows the collection.
 * @returns {string} « col » or « pro »
 */
const homeTab = () => (ui.hq.trim() ? 'col' : ui.tab);
