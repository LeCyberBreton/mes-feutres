/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The three tiles: épuisés, en réserve, à racheter.
 */

/**
 * The three tiles épuisés / en réserve / à racheter.
 * @param {Object} t - totals()
 * @returns {string}
 */
function tilesHTML(t) {
  return `<button class="tile out" data-act="tile" data-k="out"><b>${t.out}</b><small>${T('Épuisés')}</small></button>
<button class="tile res" data-act="tile" data-k="res"><b>${t.res}</b><small>${T('En réserve')}${t.sum > t.res ? T(' · {0} pièces', t.sum) : ''}</small></button>
<button class="tile buy" data-act="tile" data-k="cart"><b>${t.cart}</b><small>${T('À racheter')}</small></button>`;
}
