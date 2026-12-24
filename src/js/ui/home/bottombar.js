/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The bottom bar of the home screen: Accueil, Feutres, Courses and Menu.
 */

/**
 * One section button of the bottom bar: icon and name.
 * @param {string} k - « pro » or « col »
 * @param {string} icon - name of the icon
 * @param {string} label - the section
 * @returns {string}
 */
const bbTab = (k, icon, label) => `<button class="bb" data-act="tab" data-k="${k}">${ic(icon)}<span>${label}</span></button>`;

/**
 * The bottom bar, the only navigation of the home screen: Accueil, Feutres, Courses (with the number of
 * markers to buy) and Menu. Courses and Menu keep the data-act of the buttons they replaced (tile, hmenu).
 * @returns {string}
 */
const bbarHTML = () => `<nav class="bbar" aria-label="${esc(T('Barre du bas'))}">
  ${bbTab('pro', 'home', T('Accueil'))}
  ${bbTab('col', 'edit', T('Feutres'))}
  <button class="bb" data-act="tile" data-k="cart">${ic('bag')}<span>${T('Courses')} <b class="bbn buy" data-r="cartn"></b></span></button>
  <button class="bb" data-act="hmenu">${ic('menu')}<span>${T('Menu')}</span></button>
</nav>`;

/**
 * Brings the bottom bar up to date: the markers to buy (when there are some) and the section that is shown.
 * @param {string} tab - « col » or « pro »
 * @param {number} cart - markers to buy
 */
function bbarSync(tab, cart) {
  setR(document, 'cartn', cart ? String(cart) : '');
  $$('.bbar [data-act="tab"]').forEach(b => { if (b.dataset.k === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
}
