/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The bottom bar of the home screen: Projets, Collection, À racheter and Menu.
 */

/**
 * One section button of the bottom bar: icon, name and how many items the section holds.
 * @param {string} k - « pro » or « col »
 * @param {string} icon - name of the icon
 * @param {string} label - the section
 * @returns {string}
 */
const bbTab = (k, icon, label) => `<button class="bb" data-act="tab" data-k="${k}">${ic(icon)}<span>${label} <b class="bbn" data-r="${k}n"></b></span></button>`;

/**
 * The bottom bar, the only navigation of the home screen: Projets, Collection, À racheter (with the number of
 * markers to buy) and Menu. À racheter and Menu keep the data-act of the buttons they replaced (tile, hmenu).
 * @returns {string}
 */
const bbarHTML = () => `<nav class="bbar" aria-label="${esc(T('Barre du bas'))}">
  ${bbTab('pro', 'palette', T('Projets'))}
  ${bbTab('col', 'layers', T('Collection'))}
  <button class="bb" data-act="tile" data-k="cart">${ic('bag')}<span>${T('À racheter')} <b class="bbn buy" data-r="cartn"></b></span></button>
  <button class="bb" data-act="hmenu">${ic('more')}<span>${T('Menu')}</span></button>
</nav>`;

/**
 * Brings the bottom bar up to date: the numbers (projects and sets always, markers to buy when there are some)
 * and the section that is shown.
 * @param {string} tab - « col » or « pro »
 * @param {{pro: number, sets: number, cart: number}} n - the numbers
 */
function bbarSync(tab, n) {
  setR(document, 'pron', String(n.pro));
  setR(document, 'coln', String(n.sets));
  setR(document, 'cartn', n.cart ? String(n.cart) : '');
  $$('.bbar [data-act="tab"]').forEach(b => {
    if (b.dataset.k === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    const what = b.dataset.k === 'pro' ? plural(n.pro, T('projet'), T('projets')) : plural(n.sets, T('coffret'), T('coffrets'));
    b.setAttribute('aria-label', (b.dataset.k === 'pro' ? T('Projets') : T('Collection')) + ', ' + what);
  });
}
