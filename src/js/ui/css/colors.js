/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file cc(): the class that paints an element with a colour of the collection.
 */

/**
 * Class that sets --c (the colour) and --t (the readable text colour on it) for an element; the
 * stylesheet does the painting (dots, mini dots, swatches…).
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @returns {string} the class name, or '' when the colour is not valid (no colour known)
 */
function cc(hex) {
  const h = String(hex || '').toLowerCase();
  return /^[0-9a-f]{6}$/.test(h) ? dynClass('k' + h, '--c:#' + h + ';--t:' + textOn(h)) : '';
}

/**
 * Same as cc() with a leading space, ready to append to a class attribute.
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @returns {string} " k…" or ''
 */
function ccs(hex) { const c = cc(hex); return c ? ' ' + c : ''; }
