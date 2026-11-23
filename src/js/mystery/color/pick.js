/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Palette selection: real CIEDE2000 cost matrix between the owned markers and the
 * dominant colours of the picture, then a greedy choice (see choose.js).
 */

/**
 * Choose the markers that best represent the picture.
 * @param {Object} h histogram from mysHist
 * @param {Array} cat catalogue from mysCatalog
 * @param {Object} o options (colors, minColors, minSep, rare, minGain, maxBins)
 * @returns {number[]} indices into `cat` of the chosen markers, in choice order
 */
function mysPick(h, cat, o) {
  const m = Math.min(h.m, o.maxBins), n = cat.length;
  const ord = Array.from({ length: h.m }, (_, i) => i)
    .sort((a, b) => h.cnt[b] - h.cnt[a])
    .slice(0, m);
  const w = new Float64Array(m), D = new Float32Array(n * m);
  for (let i = 0; i < m; i++) {
    const b = 3 * ord[i], ch = Math.hypot(h.lab[b + 1], h.lab[b + 2]);
    w[i] = Math.pow(h.cnt[ord[i]], o.rare) * (o.chromaW ? 1 + ch / o.chromaW : 1);
  }
  for (let j = 0; j < n; j++) {
    const c = cat[j].lab;
    for (let i = 0; i < m; i++) {
      const b = 3 * ord[i];
      D[j * m + i] = mysDe00(c[0], c[1], c[2], h.lab[b], h.lab[b + 1], h.lab[b + 2]);
    }
  }
  return mysGreedy(D, w, cat, o);
}
