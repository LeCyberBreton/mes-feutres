/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The background of a digital page: its most common colour, whatever the shade (white, cream, black…).
 */

/**
 * The most common colour of the working copy: the box of 16 × 16 × 16 (on the square root of the light) with
 * most pixels, then the median colour of the pixels around it.
 * @param {Scan} d - the scan
 * @returns {?number[]} [R, G, B] in linear light, or null when no colour covers at least 8 % of the picture
 */
function detBackground(d) {
  const { N, R, G, B } = d, bins = new Uint32Array(4096), q = v => Math.min(15, Math.floor(Math.sqrt(v < 0 ? 0 : v) * 15.99));
  for (let i = 0; i < N; i++) bins[(q(R[i]) << 8) | (q(G[i]) << 4) | q(B[i])]++;
  let best = 0;
  for (let b = 1; b < 4096; b++) if (bins[b] > bins[best]) best = b;
  if (bins[best] < N * 0.08) return null;
  const c = [(best >> 8) & 15, (best >> 4) & 15, best & 15].map(k => (k + 0.5) / 16), sel = [];
  for (let i = 0; i < N; i++) if (Math.abs(Math.sqrt(R[i]) - c[0]) < 0.07 && Math.abs(Math.sqrt(G[i]) - c[1]) < 0.07 && Math.abs(Math.sqrt(B[i]) - c[2]) < 0.07) sel.push(i);
  return [detHistMedian(R, sel), detHistMedian(G, sel), detHistMedian(B, sel)];
}
