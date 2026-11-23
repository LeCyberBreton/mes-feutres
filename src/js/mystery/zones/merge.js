/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Remove the zones that cannot carry a number: too small or too thin.
 */

/**
 * List the zones to merge: area below the minimum, or no spot where the number fits.
 * @param {Object} z zones from mysFlood
 * @param {Int32Array|null} spots number position per zone (-1 = none); null = area test only
 * @param {Object} st state (plan)
 * @returns {number[]} zone ids, smallest first (empty when there is a single zone)
 */
function mysSmall(z, spots, st) {
  const out = [];
  if (z.Z < 2) return out;
  for (let i = 0; i < z.Z; i++) {
    const tiny = z.area[i] < st.plan.minArea || (spots && spots[i] < 0);
    if (z.lab[i] !== mysInk() && tiny) out.push(i);
  }
  return out.sort((a, b) => z.area[a] - z.area[b]);
}

/**
 * Distance map (kept in st.dist) and pole of every zone.
 * @param {Object} st state
 * @param {Object} z zones from mysFlood
 * @returns {{r: Float32Array, at: Int32Array}} poles from mysPeaks
 */
function mysPoles(st, z) {
  st.dist = mysDist(z.zid, st.w, st.h);
  return mysPeaks(z.zid, st.dist, z.Z, st.w, st.h);
}

/**
 * Merge until every zone has a number spot. The first two passes only look at the area (most
 * zones are noise specks, no distance map needed); later passes use the exact box test.
 * Leaves st.zones, st.dist and st.spots describing the final label map.
 * @param {Object} st state (lab, w, h, o, plan, pal, pde)
 */
function mysMergeLoop(st) {
  let z, spots, quick = 0, full = 0;
  for (;;) {
    z = mysFlood(st.lab, st.w, st.h);
    let todo = quick < 2 ? mysSmall(z, null, st) : [];
    spots = null;
    if (todo.length) quick++;
    else {
      spots = mysSpots(st, z, mysPoles(st, z));
      todo = mysSmall(z, spots, st);
      if (!todo.length || full++ >= st.o.maxMerge) break;
    }
    if (!mysApplyMerge(st, z, todo)) break;
  }
  if (!spots) spots = mysSpots(st, z, mysPoles(st, z));
  st.zones = z;
  st.spots = spots;
  st.passes = (st.passes || 0) + full;
}

/**
 * Clean the zones: merge the small ones, cut the thin parts, merge again.
 * @param {Object} st state (see mysMergeLoop)
 */
function mysMerge(st) {
  mysMergeLoop(st);
  if (st.o.minWidthMm > 0 && mysThin(st)) mysMergeLoop(st);
}
