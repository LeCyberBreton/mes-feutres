/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Zone numbers: one per zone, at the spot found by the merge step.
 */

/**
 * Place the number of every zone that has a spot. The merge step already removed the zones
 * that are too small; zones still without a spot (merge pass limit reached) are counted in
 * `miss` rather than given an illegible number.
 * @param {Object} st state (zones, spots, plan, o, w)
 * @returns {{list: Array<{x: number, y: number, k: number, s: string, zone: number,
 *   white: boolean}>, miss: number}} text boxes (top-left corner in mm on the page, k = digit
 *   scale, white = zone left white) and the number of zones left unnumbered
 */
function mysNumbers(st) {
  const z = st.zones, plan = st.plan, b = plan.lay.box, list = [];
  let miss = 0;
  for (let i = 0; i < z.Z; i++) {
    const p = st.spots[i], text = String(z.lab[i] + 1), k = st.spots.k ? st.spots.k[i] : 1;
    const nd = mysNeed(st.o, text.length);
    if (z.lab[i] === mysInk() || (p < 0 && (z.lab[i] === st.pen || z.lab[i] === st.paper))) {
      continue;
    }
    if (p < 0) { miss++; continue; }
    const cx = (p % st.w) + 0.5, cy = Math.floor(p / st.w) + 0.5;
    list.push({
      x: b.x + cx * plan.s - (k * nd.w) / 2,
      y: b.y + cy * plan.s - (k * nd.h) / 2,
      k,
      s: text,
      zone: i,
      white: mysIsWhite(st.pal && st.pal[z.lab[i]]),
    });
  }
  return { list, miss };
}
