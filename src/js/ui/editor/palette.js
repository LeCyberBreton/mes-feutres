/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The palette buttons of the editor.
 */

/**
 * The preset colour buttons.
 * @param {string} sel - the selected colour
 * @param {string} act - data-act of the buttons
 * @returns {string}
 */
function palHTML(sel, act) {
  return PALETTE.map(h => `<button class="${cc(h)}${sel === h ? ' on' : ''}" data-act="${act}" data-hex="${h}" aria-label="#${h}"></button>`).join('');
}
