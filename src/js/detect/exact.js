/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The reader for digital sources (screenshot, PDF page): same steps, but nothing to correct.
 */

/**
 * Finds the swatches of a screenshot or of the render of a PDF page. The background can be of any colour,
 * even a perfectly flat one; the colours are read as they are (hex equals raw), so they are exact.
 * @param {{data: Uint8ClampedArray, width: number, height: number}} img - RGBA pixels
 * @param {{max?: number, te?: number, ti?: number}} opt - size and sensitivity tuning (ti is 2.5 here: no noise to ignore)
 * @returns {Detection} swatches in reading order; paper is the colour of the background
 */
function detectExact(img, opt) {
  const d = detDownsample(img, opt);
  if (d.tiny) return detEmpty(d, true);
  const bg = detBackground(d);
  if (!bg) return detEmpty(d, true);
  d.nR = d.R; d.nG = d.G; d.nB = d.B;
  d.re = Math.max(1, Math.round(2 * d.s));
  const ink = detInkMask(d, d, { te: opt.te, ti: opt.ti || 2.5, ref: lin2lab(bg[0], bg[1], bg[2]) });
  return detAssemble(d, ink, linHex(bg[0], bg[1], bg[2]), true);
}
