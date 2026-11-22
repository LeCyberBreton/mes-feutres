/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 7 of the photo reader: the colour of each swatch.
 */

/**
 * Median of a list of numbers (the list is sorted in place).
 * @param {number[]} arr - values
 * @returns {number} the middle value
 */
function detMedian(arr) { arr.sort((a, b) => a - b); return arr[arr.length >> 1]; }

/**
 * Colour of each swatch = median of its (eroded) interior, in the normalised photo (hex) and in the raw
 * photo (raw).
 * @param {Scan} d - the scan (planes R, G, B, normalised planes nR, nG, nB, and re)
 * @param {Component[]} kept - the swatches
 * @param {Int32Array} lab - label of every pixel
 * @returns {ScanSwatch[]} swatches with centre (cx, cy), radius rr (in working pixels), hex and raw
 */
function detSwatchColours(d, kept, lab) {
  const { N, R, G, B, nR, nG, nB, re } = d;
  const byId = new Map(kept.map(c => [c.id, { R: [], G: [], B: [], r: [], g: [], b: [] }]));
  if (kept.length) for (let i = 0; i < N; i++) {
    const l = lab[i]; if (!l) continue;
    const o = byId.get(l); if (!o) continue;
    o.R.push(nR[i]); o.G.push(nG[i]); o.B.push(nB[i]); o.r.push(R[i]); o.g.push(G[i]); o.b.push(B[i]);
  }
  return kept.map(c => {
    const o = byId.get(c.id);
    return { cx: c.cx, cy: c.cy, rr: (Math.max(c.bw, c.bh) / 2) + re, hex: linHex(detMedian(o.R), detMedian(o.G), detMedian(o.B)), raw: linHex(detMedian(o.r), detMedian(o.g), detMedian(o.b)) };
  });
}
