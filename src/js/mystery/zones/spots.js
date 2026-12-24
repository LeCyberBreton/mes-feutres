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
 * Number scales tried, largest first: 1, then down to digitMinMm / digitMm in two steps.
 * @param {Object} o options (digitMm, digitMinMm)
 * @returns {number[]} scale factors of the digit size
 */
function mysScales(o) {
  const lo = Math.min(1, (o.digitMinMm || o.digitMm) / o.digitMm);
  return lo >= 1 ? [1] : [1, (1 + lo) / 2, lo];
}

/**
 * Where a number of scale k fits in zone i: the pole when a circle fits, else the first of nine
 * nearby centres where the exact box fits, else -1.
 * @param {Object} st state (o, plan, w, dist)
 * @param {Object} z zones
 * @param {{r: Float32Array, at: Int32Array}} pk poles
 * @param {number} i zone
 * @param {number} k digit scale
 * @returns {number} pixel index or -1
 */
function mysSpotAt(st, z, pk, i, k) {
  const o = st.o, s = st.plan.s, W = st.w, c = o.clearMm / s + o.slackPx;
  const shifts = [0, 0, -1, 0, 1, 0, 0, -1, 0, 1, -1, -1, 1, -1, -1, 1, 1, 1];
  const nd = mysNeed(o, String(z.lab[i] + 1).length), hw = (k * nd.w) / 2 / s;
  const hh = (k * nd.h) / 2 / s;
  if (pk.r[i] < hh + c) return -1;
  const p = pk.at[i], cx = p % W, cy = Math.floor(p / W);
  if (st.dist[p] + 0.5 >= Math.hypot(hw, hh) + c) return p;
  for (let t = 0; t < shifts.length; t += 2) {
    const x = cx + (shifts[t] * hw) / 2, y = cy + (shifts[t + 1] * hh) / 2;
    if (mysBoxOk(st, z, i, [x, y, hw, hh, c])) return Math.round(y) * W + Math.round(x);
  }
  return -1;
}

/**
 * Number position of every zone, trying smaller digits (mysScales) when the full size fits nowhere.
 * @param {Object} st state (o, plan, w, dist)
 * @param {Object} z zones from mysFlood
 * @param {{r: Float32Array, at: Int32Array}} pk poles from mysPeaks
 * @returns {Int32Array} pixel index of the number centre per zone, or -1; its `k` property holds
 *   the digit scale per zone
 */
function mysSpots(st, z, pk) {
  const out = new Int32Array(z.Z).fill(-1), ks = new Float32Array(z.Z).fill(1);
  const sc = mysScales(st.o), f = st.face && st.face(z);
  for (let i = 0; i < z.Z; i++) {
    if (z.lab[i] === mysInk()) continue;
    for (const k of sc) {
      if (f && k < f.k[i]) break;
      const p = mysSpotAt(st, z, pk, i, k);
      if (p >= 0) { out[i] = p; ks[i] = k; break; }
    }
  }
  out.k = ks;
  return out;
}
