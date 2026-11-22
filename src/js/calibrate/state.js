/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » : what the check screen shows, worked out from the state of the sheet.
 */

/**
 * The rows of the check screen: for every row, the colour the marker has now, the colour read on its stroke, the doubts, and which rows will be saved.
 * @param {Layer} L - the sheet « calib » (props: nums, strokes, slots, ok)
 * @param {MarkerSet} set - the set that is measured
 * @returns {{n: number, cur: string[], read: string[], doubts: Array, skip: Set<number>, saved: number}} n: how many markers; cur and read have one entry per row
 *   (rows after the last marker are strokes in excess); skip: the doubts that were not confirmed; saved: how many colours « Enregistrer » writes
 */
function calView(L, set) {
  const p = L.props, n = p.nums.length;
  const cur = p.nums.map(num => mInfo(set, num).color), read = p.slots.map((s, i) => i < n && s >= 0 ? p.strokes[s].hex : '');
  const doubts = calDoubts(cur, read.slice(0, n)), skip = new Set();
  doubts.forEach((d, i) => { if (d && !p.ok.has(i)) skip.add(i); });
  return { n, cur, read, doubts, skip, saved: read.slice(0, n).filter((h, i) => h && !skip.has(i)).length };
}
