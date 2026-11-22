/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file detectPalette(): the photo reader, from pixels to the list of swatches and their colours.
 */

/**
 * Finds the colour swatches printed on a photographed page and reads their colours, corrected with the
 * paper as white (automatic white balance). Everything runs on the phone; nothing is uploaded.
 * Steps: working copy · paper colour · lighting removed · ink · erosion · shapes · swatches · colours · order.
 * With opt.exact the picture is a screenshot or a PDF page and detectExact() reads it instead.
 * @param {{data: Uint8ClampedArray, width: number, height: number}} img - RGBA pixels
 * @param {{max?: number, te?: number, ti?: number, exact?: boolean}} [opt] - size and sensitivity tuning, exact reading
 * @returns {Detection} swatches in reading order, paper colour, size, and sample(x, y) for a manual reading
 */
function detectPalette(img, opt) {
  opt = opt || {};
  if (opt.exact) return detectExact(img, opt);
  const d = detDownsample(img, opt);
  if (d.tiny) return detEmpty(d, false);
  const p0 = detPaper(d);
  if (!p0) return detEmpty(d, false);
  const mask = detPaperMask(d, p0), n = detRemoveLighting(d, p0, mask);
  d.nR = n.R; d.nG = n.G; d.nB = n.B;
  d.re = Math.max(1, Math.round(2 * d.s));
  return detAssemble(d, detInkMask(d, n, Object.assign({ mask }, opt)), linHex(p0[0], p0[1], p0[2]), false);
}
