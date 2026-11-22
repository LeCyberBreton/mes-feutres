/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Display names of a set.
 */

/**
 * A set name without the word « couleurs » ("72 couleurs" gives "72").
 * @param {string} n - set name
 * @returns {string}
 */
const shortName = n => String(n).replace(/\s*(couleurs?|coul\.?|colou?rs?)\s*$/i, '');

/**
 * Full set label: "72 couleurs · Glitter color (pailleté) · SG".
 * @param {MarkerSet} s - 
 * @returns {string}
 */
const setFull = s => s.name + (s.tag ? ' · ' + s.tag : '');                  /* "72 couleurs · Glitter color (pailleté) · SG" */

/**
 * Short set label: "72 · Glitter color (pailleté) · SG".
 * @param {MarkerSet} s - 
 * @returns {string}
 */
const setShort = s => shortName(s.name) + (s.tag ? ' · ' + s.tag : '');       /* "72 · Glitter color (pailleté) · SG" */

/**
 * A set with its brand, for the messages: "Flysea 164".
 * @param {MarkerSet} s - a set with its product
 * @returns {string}
 */
const setBrand = s => s.product.brand + ' ' + setShort(s);
