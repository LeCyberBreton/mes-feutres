/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Size mode: the marker of the other group that is the closest to a palette colour.
 */

/**
 * The marker of the other group (small zones / large zones) closest to a palette entry, by
 * CIEDE2000.
 * @param {Object} st state (cat: catalogue entries, each with a group `grp`: "s" or "b")
 * @param {{grp: string, lab: number[]}} c a palette entry
 * @returns {?Object} the catalogue entry of the other group, or null when it has no marker
 */
function mysTwin(st, c) {
  let best = null, bd = Infinity;
  for (const e of st.cat) {
    if (!e.grp || e.grp === c.grp) continue;
    const d = mysDe00(c.lab[0], c.lab[1], c.lab[2], e.lab[0], e.lab[1], e.lab[2]);
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}
