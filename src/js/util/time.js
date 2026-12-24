/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Time helpers: sleep() and the local date stamp used in file names.
 */

/**
 * A promise that resolves after a delay.
 * @param {number} ms - milliseconds
 * @returns {Promise<void>}
 */
const sleep = ms => new Promise(r => setTimeout(r, ms));

/**
 * Today's date where the person is (not UTC) as YYYY-MM-DD, used in file names.
 * @returns {string}
 */
const stamp = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };   /* the date where the person is (not UTC), as in the file name of the PDF's own date line */
