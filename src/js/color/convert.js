/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Hex, RGB and HSL conversions and the parsing of a typed colour code.
 */

/**
 * True for exactly six hexadecimal digits.
 * @param {*} h - the value
 * @returns {boolean}
 */
const isHex = h => /^[0-9A-Fa-f]{6}$/.test(h || '');

/**
 * Splits "RRGGBB" into [r, g, b] (0–255).
 * @param {string} h - colour as "RRGGBB"
 * @returns {number[]}
 */
const hex2rgb = h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];

/**
 * RGB (0–255) to HSL: hue 0–360, saturation and lightness 0–1.
 * @param {number} r - red 0–255
 * @param {number} g - green 0–255
 * @param {number} b - blue 0–255
 * @returns {number[]} [h, s, l]
 */
function rgb2hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, s = 0;
  if (d) {
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    if (mx === r) h = (g - b) / d + (g < b ? 6 : 0); else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}

/**
 * HSL to "RRGGBB" in upper case.
 * @param {number} h - hue 0–360
 * @param {number} s - saturation 0–100
 * @param {number} l - lightness 0–100
 * @returns {string}
 */
function hsl2hex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const x = v => Math.round(255 * v).toString(16).padStart(2, '0');
  return (x(f(0)) + x(f(8)) + x(f(4))).toUpperCase();
}

/**
 * Cleans a typed colour code: accepts "d4857a", "#D4857A" and the short form "f80".
 * @param {*} v - the typed text
 * @returns {string} "RRGGBB" in upper case, or "" when invalid
 */
function parseHexInput(v) {
  v = String(v || '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(v)) v = v.split('').map(c => c + c).join('');
  return isHex(v) ? v.toUpperCase() : '';
}

/**
 * Hex colour to [hue 0–360, saturation 0–100, lightness 0–100]; a grey keeps the previous hue so
 * sliders do not jump.
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @param {number[]} [prev] - previous [h, s, l]
 * @returns {number[]}
 */
function hexHsl(hex, prev) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  return [s === 0 && prev ? prev[0] : h, s * 100, l * 100];
}
