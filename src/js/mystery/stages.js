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
  const g = mysDetex(st.grid, st.o.blurMm / st.plan.s, 1.5 / st.plan.s);
  st.rgb = mysSmooth(g, st.o.bilateral, st.o.sigma, st.o.smoothMm / st.plan.s).rgb;
}

/**
 * Histogram, then choice of the markers; palette numbers follow lightness (light first).
 * @param {Object} st state
 */
function mysStPalette(st) {
  st.hist = mysHist(st.rgb, st.w * st.h, st.o.histBits);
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
  st.lab = mysVote(st.lab, st.w, st.h, Math.round(st.o.voteMm / st.plan.s));
  mysInkStamp(st);
}

/**
 * Merge zones that cannot carry a number, drop unused palette colours, cut into cells, then (size
 * mode) give each zone the marker of the group that suits its size.
 * @param {Object} st state
 */
function mysStMerge(st) {
  mysPalDe(st);
  mysMerge(st);
  mysCompact(st);
  mysInkSettle(st);
  mysSplit(st);
  mysSizeInit(st);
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
  const g = st.o.curveMm / st.plan.s, k = Math.round(st.o.cornerMm / st.plan.s);
  st.curves = [];
  for (const ch of st.chains) {
    for (const p of mysCutCorners(ch, k, st.o.cornerDeg)) {
      const sm = mysGauss(mysTaubin(p.pts, p.closed, st.o.taubin), p.closed, g);
      st.curves.push({ c: mysFitChain(sm, p.closed, st.o.fitTol), closed: p.closed });
    }
  }
}

/**
 * Build the page model in millimetres (curves, numbers, legend); the legend comes back to
 * page 1 when few colours were found and the picture leaves room (mysLegFit).
 * @param {Object} st state
 */
function mysStDraw(st) {
  mysLegFit(st);
  st.draw = mysDraw(st);
}

/**
 * Write the SVG document.
 * @param {Object} st state
 */
function mysStSvg(st) {
  st.svg = mysSvg(st.draw);
}
