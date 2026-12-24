/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Sort keys that order colours by hue, then lightness, with greys and unknown colours last.
 */

/**
 * Sort key of a colour: hues by hue then lightness, greys by lightness, unknown colours last.
 * @param {string} hex - colour, or "" when unknown
 * @returns {number[]}
 */
function sortKey(hex) {
  if (!hex) return [3, 0, 0];
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  if (s < 0.12 || l < 0.08 || l > 0.95) return [2, -l, 0];
  return [0, h, -l];
}

/**
 * Compares two sort keys (for Array.sort).
 * @param {number[]} a - first key
 * @param {number[]} b - second key
 * @returns {number}
 */
const cmpKey = (a, b) => (a[0] - b[0]) || (a[1] - b[1]) || (a[2] - b[2]);
