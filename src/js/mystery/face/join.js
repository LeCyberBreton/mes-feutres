/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Joins the small zones of a face, the least visible loss first.
 */

/**
 * Join neighbouring zones as long as it hardly shows: the cost is the error added (squared colour
 * difference x area x weight) for each millimetre of line saved, as in the segmentation of
 * Koepfler, Lopez and Morel. Zones too small to be coloured always join their closest neighbour.
 * @param {Object} st state (plan)
 * @param {Object} q zones from mysFaceZones, changed
 * @param {Uint8Array} kind class of each zone: a pupil, an iris or a reflection never joins
 * @returns {Int32Array} new zone of each zone
 */
function mysFaceJoinZones(st, q, kind) {
  const { area, wt, sum, nb } = q, s = st.plan.s, set = mysFaceSettings();
  const least = set.least / (s * s);
  const to = Int32Array.from(area, (v, i) => i), age = new Int32Array(area.length), heap = [];
  const cost = (a, b) => {
    if (kind[a] > 6 || kind[b] > 6) return Infinity;
    let d = 0;
    for (let c = 0; c < 3; c++) d += (sum[3 * a + c] / area[a] - sum[3 * b + c] / area[b]) ** 2;
    const A = area[a], B = area[b], w = (wt[a] + wt[b]) / (A + B), m = A < B ? a : b;
    const v = (d * w * ((A * B) / (A + B)) * s) / nb[a].get(b);
    return area[m] < least * (wt[m] > 2 * area[m] ? 0.6 : 1) ? v * 1e-4 : v;
  };
  const put = (a) => {                         /* only the best neighbour of each zone waits */
    let low = Infinity, best = -1;
    for (const b of nb[a].keys()) { const c = cost(a, b); if (c < low) { low = c; best = b; } }
    if (best >= 0 && low <= set.stop) mysHeapPut(heap, [low, a, best, age[a], age[best]]);
  };
  for (let a = 0; a < area.length; a++) put(a);
  while (heap.length) {
    const e = mysHeapTake(heap);
    if (age[e[1]] !== e[3]) continue;
    if (age[e[2]] !== e[4]) { put(e[1]); continue; }
    const big = nb[e[1]].size >= nb[e[2]].size, x = big ? e[1] : e[2], y = big ? e[2] : e[1];
    to[y] = x;
    area[x] += area[y];
    wt[x] += wt[y];
    for (let c = 0; c < 3; c++) sum[3 * x + c] += sum[3 * y + c];
    nb[x].delete(y);
    for (const [k, len] of nb[y]) {
      if (k === x) continue;
      const all = (nb[x].get(k) || 0) + len;
      nb[k].delete(y);
      nb[k].set(x, all);
      nb[x].set(k, all);
    }
    nb[y].clear();
    age[x]++;
    age[y] = -1;
    put(x);
  }
  for (let i = 0; i < to.length; i++) {
    let k = i;
    while (to[k] !== k) k = to[k];
    to[i] = k;
  }
  return to;
}
