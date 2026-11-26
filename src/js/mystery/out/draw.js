/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Page model in millimetres, shared by the SVG and PDF writers.
 */

/**
 * Convert the fitted curves to page millimetres and gather numbers and legend.
 * @param {Object} st state (curves, plan, o, pal, zones, peaks, w)
 * @returns {Object} {page, box, o, curves, nums, glyphs, rows, unnumbered}
 */
function mysDraw(st) {
  const plan = st.plan, b = plan.lay.box, s = plan.s;
  const page = (cv) => {
    const c = new Float32Array(cv.c.length);
    for (let i = 0; i < c.length; i += 2) {
      c[i] = b.x + cv.c[i] * s;
      c[i + 1] = b.y + cv.c[i + 1] * s;
    }
    return { c, closed: cv.closed };
  };
  const curves = st.curves.map(page);
  const nums = mysNumbers(st);
  return {
    page: { w: plan.lay.pw, h: plan.lay.ph },
    two: !!plan.lay.pal.page2,
    box: b,
    o: st.o,
    curves,
    nums: nums.list,
    unnumbered: nums.miss,
    glyphs: mysGlyphs(st.o.digitMm / 10),
    rows: mysLegend(plan.lay, st.pal, st.o, st.pen, st.paper),
  };
}
