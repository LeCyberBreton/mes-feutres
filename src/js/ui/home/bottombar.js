/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The bottom bar of the home screen: Collection, Scanner (the large button), Courses and Menu.
 */

/**
 * The bottom bar. Courses and Menu keep the data-act of the buttons they replace (tile, hmenu), so that
 * the sheets they open and the tests that touch them do not change.
 * @returns {string}
 */
const bbarHTML = () => `<nav class="bbar" aria-label="${esc(T('Barre du bas'))}">
  <button class="bb" data-act="bhome" aria-current="page">${ic('layers')}<span>${T('Collection')}</span></button>
  <button class="bb scan" data-act="scan">${ic('camera')}<span>${T('Scanner')}</span></button>
  <button class="bb" data-act="tile" data-k="cart">${ic('bag')}<span class="nbadge" data-r="cartn"></span><span>${T('À racheter')}</span></button>
  <button class="bb" data-act="hmenu">${ic('more')}<span>${T('Menu')}</span></button>
</nav>`;
