/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Where a zone number fits: exact box test on the distance map, with clearance.
 */

/**
 * Test the whole number box around (cx, cy): every pixel must belong to zone i and keep the
 * clearance `c` (grid pixels) from any border.
 * @param {Object} st state (w, h, dist)
 * @param {Object} z zones from mysFlood
 * @param {number} i zone id
 * @param {number[]} q [cx, cy, halfWidth, halfHeight, clearance] in grid pixels
 * @returns {boolean} true when the box fits
 */
function mysBoxOk(st, z, i, q) {
  const W = st.w, x0 = Math.round(q[0] - q[2]), x1 = Math.round(q[0] + q[2]);
  const y0 = Math.round(q[1] - q[3]), y1 = Math.round(q[1] + q[3]);
  if (x0 < 0 || y0 < 0 || x1 >= W || y1 >= st.h) return false;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const p = y * W + x;
      if (z.zid[p] !== i || st.dist[p] + 0.5 < q[4]) return false;
    }
  }
  return true;
}

/**
 * Number position of every zone: the pole when a circle fits, else the first of nine nearby
 * centres where the exact box fits, else -1 (the zone is too small or too thin).
 * @param {Object} st state (o, plan, w, dist)
 * @param {Object} z zones from mysFlood
 * @param {{r: Float32Array, at: Int32Array}} pk poles from mysPeaks
 * @returns {Int32Array} pixel index of the number centre per zone, or -1
 */
function mysSpots(st, z, pk) {
  const o = st.o, s = st.plan.s, W = st.w, out = new Int32Array(z.Z).fill(-1);
  const c = o.clearMm / s + o.slackPx;
  const shifts = [0, 0, -1, 0, 1, 0, 0, -1, 0, 1, -1, -1, 1, -1, -1, 1, 1, 1];
  for (let i = 0; i < z.Z; i++) {
    const nd = mysNeed(o, String(z.lab[i] + 1).length), hw = nd.w / 2 / s, hh = nd.h / 2 / s;
    if (pk.r[i] < hh + c) continue;
    const p = pk.at[i], cx = p % W, cy = Math.floor(p / W);
    if (st.dist[p] + 0.5 >= Math.hypot(hw, hh) + c) { out[i] = p; continue; }
    for (let k = 0; k < shifts.length; k += 2) {
      const x = cx + (shifts[k] * hw) / 2, y = cy + (shifts[k + 1] * hh) / 2;
      if (mysBoxOk(st, z, i, [x, y, hw, hh, c])) {
        out[i] = Math.round(y) * W + Math.round(x);
        break;
      }
    }
  }
  return out;
}
