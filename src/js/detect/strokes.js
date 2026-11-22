/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file detectStrokes(): the reader for strokes of felt-tip on white paper, used to measure the real ink of your own markers.
 */

/**
 * Finds the strokes (or small patches) of felt-tip on a photographed sheet of white paper and reads the colour of each one, with the
 * paper as white, like detectPalette(): same working copy, paper, lighting and ink steps; then the shapes kept are the strokes
 * (long and thin allowed) and the order is the reading order (rows from top to bottom, left to right), the rows being as thick as a stroke.
 * @param {{data: Uint8ClampedArray, width: number, height: number}} img - RGBA pixels
 * @param {{max?: number, te?: number, ti?: number, expect?: number}} [opt] - size and sensitivity tuning (ti is 5: pale inks count; te is 12: the streaks of a stroke are not edges); expect: how many strokes there should be
 * @returns {Detection} the strokes in reading order: x and y are the centre, r half the length (fractions of the width), hex the corrected colour, raw the camera's
 */
function detectStrokes(img, opt) {
  opt = opt || {};
  const d = detDownsample(img, opt);
  if (d.tiny) return detEmpty(d, false);
  const p0 = detPaper(d);
  if (!p0) return detEmpty(d, false);
  const mask = detPaperMask(d, p0), n = detRemoveLighting(d, p0, mask);
  d.nR = n.R; d.nG = n.G; d.nB = n.B; d.re = Math.max(1, Math.round(1.5 * d.s));            /* printed lines are thinner than twice that */
  const ink = detInkMask(d, n, Object.assign({ ti: 5, te: 12, mask }, opt)), er = detErode(detFillHoles(ink, d), d), { lab, comps } = detComponents(er, d);
  const kept = detKeepStrokes(comps, d, opt.expect), sw = detSwatchColours(d, kept, detStrokeInterior(er, lab, kept, d));
  sw.forEach((a, i) => { a.len = a.rr; a.rr = Math.max(2, kept[i].th); });          /* the rows of strokes are as thick as a stroke */
  detReadingOrder(sw);
  const rad = detRadius(sw.map(a => ({ rr: a.len })), d.W);
  return {
    W: d.W, H: d.H, rad, sample: detSampler(d, rad), paper: linHex(p0[0], p0[1], p0[2]), exact: false,
    swatches: sw.map(a => ({ x: (a.cx + 0.5) / d.W, y: (a.cy + 0.5) / d.H, r: a.len / d.W, hex: a.hex, raw: a.raw }))
  };
}
