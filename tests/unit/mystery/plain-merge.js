/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The merge loop as it was before 2.39: zones and distance map computed again over the
 * whole grid after every pass. The tests require the incremental loop to end in the same state.
 */
'use strict';

/**
 * Plain merge loop (whole mysFlood and mysDist at every pass).
 * @param {Object} m module functions from load()
 * @param {Object} st state (lab, w, h, o, plan, pal, pde)
 */
function plainMergeLoop(m, st) {
  let z, spots, quick = 0, full = 0;
  for (;;) {
    z = m.mysFlood(st.lab, st.w, st.h);
    let todo = quick < 2 ? m.mysSmall(z, null, st) : [];
    spots = null;
    if (todo.length) quick++;
    else {
      spots = m.mysSpots(st, z, m.mysPoles(st, z));
      todo = m.mysSmall(z, spots, st);
      if (!todo.length || full++ >= st.o.maxMerge) break;
    }
    if (!m.mysApplyMerge(st, z, todo).n) break;
  }
  if (!spots) spots = m.mysSpots(st, z, m.mysPoles(st, z));
  st.zones = z;
  st.spots = spots;
  st.passes = (st.passes || 0) + full;
}

module.exports = { plainMergeLoop };
