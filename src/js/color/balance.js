/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file White balance with a reference white: what the person does by pointing at something white on the photo.
 */

/**
 * Corrects a colour so that a reference white becomes white: every channel is divided by the white's,
 * in linear light (what the eye does under a coloured lamp). The result is limited to the displayable colours.
 * @param {string} hex - the colour as photographed, "RRGGBB"
 * @param {string} white - what the camera saw of something that is white, "RRGGBB"
 * @returns {string} the corrected colour, "RRGGBB"
 */
function whiteBalance(hex, white) {
  const c = hex2rgb(hex), w = hex2rgb(white), k = i => SRGB_LIN[c[i]] / Math.max(0.002, SRGB_LIN[w[i]]);
  return linHex(k(0), k(1), k(2));
}
