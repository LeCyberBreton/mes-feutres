/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Legend back on page 1: the page was laid out for many colours (legend on page 2), but
 * the run found few, and the picture leaves room for them beside or under it.
 */

/**
 * The page-1 place of a legend of k cells next to a picture of a fixed size, or null.
 * The picture keeps its size and place, so zones and numbers stay as they are.
 * @param {Object} lay layout from mysLayout2 (pw, ph, box, pal.page2)
 * @param {number} k legend cells
 * @param {Object} o options (margin, gap, legW, legH)
 * @returns {?Object} the new pal, or null when the legend does not fit on page 1
 */
function mysLegPlace(lay, k, o) {
  const m = o.margin, W = lay.pw - 2 * m, H = lay.ph - 2 * m, b = lay.box, e = 1e-6;
  const sg = mysLegBox(k, W, H, true, o);
  if (b.w + o.gap + sg.w <= W + e && sg.h <= H + e) {
    return Object.assign({ x: m + b.w + o.gap, y: m, side: true }, sg);
  }
  const bg = mysLegBox(k, W, H, false, o);
  if (b.h + o.gap + bg.h <= H + e && bg.w <= W + e) {
    return Object.assign({ x: m, y: m + b.h + o.gap, side: false }, bg);
  }
  return null;
}

/**
 * Moves the legend to page 1 when the palette found has at most legOnPage colours and fits
 * beside or under the picture (st.plan.lay changes; nothing else does).
 * @param {Object} st state (plan, pal, pen, paper, o)
 */
function mysLegFit(st) {
  const lay = st.plan.lay, o = st.o;
  if (!lay.pal.page2 || st.pal.length > o.legOnPage) return;
  const notes = (st.pen != null && st.pen >= 0 ? 1 : 0) + (st.paper != null ? 1 : 0);
  const pal = mysLegPlace(lay, st.pal.length + notes, o);
  if (pal) lay.pal = pal;
}
