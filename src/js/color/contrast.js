/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Luminance, readable text colour on a background and lightness shifts.
 */

/**
 * Relative luminance (0–1) of a colour, WCAG formula.
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @returns {number}
 */
function lum(hex) {
  const [r, g, b] = hex2rgb(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Readable text colour (white or black) on a background colour.
 * @param {string} hex - background colour
 * @returns {string} "#FFFFFF" or "#000000": one of the two always reaches 4.5:1 (WCAG AA)
 */
function textOn(hex) {
  const L = lum(hex);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.05 ? '#FFFFFF' : '#000000';
}

/**
 * The colour made lighter (d > 0) or darker (d < 0), lightness kept between 3 and 97.
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @param {number} d - change in lightness points
 * @returns {string}
 */
function shiftL(hex, d) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  return hsl2hex(h, s * 100, Math.max(3, Math.min(97, l * 100 + d)));
}
