/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Colour preview of the label map (what the finished picture will look like).
 */

/**
 * Paint every pixel with the colour of its marker.
 * @param {Uint8Array} lab palette index per pixel
 * @param {number} w width
 * @param {number} h height
 * @param {Array<{rgb: number[]}>} pal palette
 * @returns {Uint8ClampedArray} RGBA bytes, ready for ImageData
 */
function mysPreview(lab, w, h, pal) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0, j = 0; i < w * h; i++, j += 4) {
    const c = pal[lab[i]].rgb;
    out[j] = c[0];
    out[j + 1] = c[1];
    out[j + 2] = c[2];
    out[j + 3] = 255;
  }
  return out;
}
