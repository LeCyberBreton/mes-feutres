/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Finds the next marker that has no colour yet.
 */

/**
 * Index of the next marker without a colour, searching from a position and wrapping around.
 * @param {MarkerSet} set - the set
 * @param {number} from - index to start after
 * @returns {number} the index, or −1 when every marker has a colour
 */
function nextUncolored(set, from) {
  const n = set.list.length;
  for (let k = 1; k <= n; k++) { const i = (from + k) % n; if (!mInfo(set, set.list[i]).color) return i; }
  return -1;
}
