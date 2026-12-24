/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Is the picture flat? A screenshot or the render of a PDF page is made of a few exact colours, one of them (the background) covering a large share of it; a photograph never is.
 */

/**
 * The share of the picture taken by its most common exact colour, counted on about 40 000 pixels spread
 * over it: 0.8 for a screenshot of a page, under 0.05 for a photograph (noise and lighting make every pixel different).
 * @param {{data: Uint8ClampedArray, width: number, height: number}} img - RGBA pixels
 * @returns {number} between 0 and 1
 */
function detFlatness(img) {
  const { data, width: w, height: h } = img, step = Math.max(1, Math.floor(Math.sqrt(w * h / 40000))), count = new Map();
  let n = 0, top = 0;
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
    const o = (y * w + x) * 4, k = (data[o] << 16) | (data[o + 1] << 8) | data[o + 2], c = (count.get(k) || 0) + 1;
    count.set(k, c); n++;
    if (c > top) top = c;
  }
  return n ? top / n : 0;
}

/**
 * True when a picture looks like a screenshot or a PDF page (a flat background) rather than a photograph.
 * The bar is high on purpose: a wrong "digital" guess skips the lighting correction of a photograph, whereas a
 * wrong "photo" guess costs a few ΔE at most on a white page. Screenshots measure 0.75 and more, photographs 0.05 and less.
 * @param {number} share - the result of detFlatness()
 * @returns {boolean}
 */
const detLooksDigital = share => share >= 0.5;
