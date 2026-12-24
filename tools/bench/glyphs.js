/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: the numbers printed inside the swatches of a colour chart (a 3 × 5 pixel font, two digits).
 */
'use strict';

const FONT = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];

/**
 * Whether a point of a swatch is on the ink of its printed number.
 * @param {number} dx - horizontal offset from the centre of the swatch, in cells
 * @param {number} dy - vertical offset from the centre, in cells
 * @param {number} n - the number, 0 to 99
 * @returns {boolean}
 */
function onDigit(dx, dy, n) {
  const x = Math.floor(dx + 3.5), y = Math.floor(dy + 2.5);
  if (y < 0 || y > 4 || x < 0 || x > 6 || x === 3) return false;
  const digit = x < 3 ? Math.floor(n / 10) % 10 : n % 10;
  return FONT[digit][y * 3 + (x < 3 ? x : x - 4)] === '1';
}

module.exports = { onDigit };
