/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Number helpers: rounding to cents and locale-aware formatting.
 */

/**
 * Rounds to two decimals.
 * @param {number} n - the number
 * @returns {number}
 */
const r2 = n => Math.round(n * 100) / 100;

/**
 * Formats a number with two decimals in the language's style (1 234,50 or 1,234.50).
 * @param {number} n - the number
 * @param {boolean} [group=true] - false removes the thousands separator
 * @returns {string}
 */
function fmtNum(n, group) {
  try { return n.toLocaleString(LANG === 'en' ? 'en-US' : 'fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: group !== false }); } catch (e) { return n.toFixed(2); }
}

/**
 * Formats a number with one decimal in the language's style (2,1 or 2.1).
 * @param {number} n - the number
 * @returns {string}
 */
function fmt1(n) {
  try { return n.toLocaleString(LANG === 'en' ? 'en-US' : 'fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); } catch (e) { return n.toFixed(1); }
}
