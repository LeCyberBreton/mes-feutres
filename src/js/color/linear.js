/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file sRGB <-> linear light conversions used by the photo reader.
 */

/** Lookup table: sRGB byte (0–255) to linear light (0–1). */
const SRGB_LIN = (() => { const t = new Float32Array(256); for (let i = 0; i < 256; i++) { const v = i / 255; t[i] = v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return t; })();

/**
 * Linear light (0–1) to sRGB (0–1), clamped.
 * @param {number} v - linear value
 * @returns {number}
 */
const lin2srgb = v => { v = v <= 0 ? 0 : v >= 1 ? 1 : v; return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; };

/** The sixteen hexadecimal digits. */
const HX = '0123456789ABCDEF';

/**
 * A byte as two upper-case hex digits.
 * @param {number} v - byte 0–255
 * @returns {string}
 */
const byteHex = v => HX[v >> 4] + HX[v & 15];

/**
 * Linear RGB (0–1 each) to "RRGGBB".
 * @param {number} R - linear red
 * @param {number} G - linear green
 * @param {number} B - linear blue
 * @returns {string}
 */
const linHex = (R, G, B) => byteHex(Math.round(255 * lin2srgb(R))) + byteHex(Math.round(255 * lin2srgb(G))) + byteHex(Math.round(255 * lin2srgb(B)));
