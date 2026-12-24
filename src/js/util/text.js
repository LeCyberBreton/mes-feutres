/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Text helpers: accent-insensitive folding for searches and French / English plurals.
 */

/**
 * Lower-cases a text and removes its accents, for accent-insensitive searches.
 * @param {*} s - the text
 * @returns {string}
 */
const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/**
 * A count with its noun: "1 feutre", "3 feutres" (English: only 1 is singular; French: 0 and 1).
 * @param {number} n - the count
 * @param {string} a - singular noun
 * @param {string} b - plural noun
 * @returns {string}
 */
const plural = (n, a, b) => n + ' ' + ((LANG === 'en' ? n === 1 : n <= 1) ? a : b);
