/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The pipeline stages. Each one reads and writes fields of the shared state `st`.
 */

/**
 * Edge-preserving smoothing of the photo.
 * @param {Object} st state
 */
function mysStSmooth(st) {
  const g = mysBlur(st.grid, st.o.blurMm / st.plan.s);
  st.rgb = mysSmooth(g, st.o.bilateral, st.o.sigma).rgb;
}

/**
 * Histogram, then choice of the markers; palette numbers follow lightness (light first).
 * @param {Object} st state
 */
function mysStPalette(st) {
  st.hist = mysHist(st.rgb, st.w * st.h);
  st.pal = mysPick(st.hist, st.cat, st.o)
    .map((j) => st.cat[j])
    .sort((a, b) => b.lab[0] - a.lab[0]);
}

/**
 * Label every pixel with its palette index.
 * @param {Object} st state
 */
function mysStAssign(st) {
  st.lab = mysAssign(st.hist, st.rgb, st.w * st.h, st.pal);
}

/**
 * Majority filter on the labels.
 * @param {Object} st state
 */
function mysStMode(st) {
  st.lab = mysMode(st.lab, st.w, st.h, st.o.modePasses);
  mysInkStamp(st);
}

/**
 * Merge zones that cannot carry a number, then drop unused palette colours.
 * @param {Object} st state
 */
function mysStMerge(st) {
  mysPalDe(st);
  mysMerge(st);
  mysCompact(st);
  mysInkSettle(st);
  mysSplit(st);
}

/**
 * Trace each shared border once on the crack-edge lattice.
 * @param {Object} st state
 */
function mysStTrace(st) {
  st.chains = mysChains(mysMasks(st.zones.zid, st.w, st.h)).concat(mysInkChains(st));
}

/**
 * Smooth every chain (ends pinned) and fit Bezier curves.
 * @param {Object} st state
 */
function mysStFit(st) {
  st.curves = st.chains.map((ch) => {
    const sm = mysTaubin(ch.pts, ch.closed, st.o.taubin);
    return { c: mysFitChain(sm, ch.closed, st.o.fitTol), closed: ch.closed };
  });
}

/**
 * Build the page model in millimetres (curves, numbers, legend).
 * @param {Object} st state
 */
function mysStDraw(st) {
  st.draw = mysDraw(st);
}

/**
 * Write the SVG document.
 * @param {Object} st state
 */
function mysStSvg(st) {
  st.svg = mysSvg(st.draw);
}
