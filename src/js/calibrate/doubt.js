/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » : the rows to check (a stroke that looks more like another marker of the sheet) and the patch that saves the colours.
 */

/**
 * The rows where the stroke is clearly closer to the colour of another marker of the sheet than to the colour of its own marker:
 * most likely the strokes are not in the order of the numbers. Markers without a known colour cannot be checked.
 * @param {string[]} cur - the colour each marker has now ('' when unknown), one per row
 * @param {string[]} read - the colour read on the stroke of each row ('' when the row has no stroke)
 * @returns {Array<?{d: number, to: number}>} for each row: null, or the distance to its own marker and the row of the closer marker
 */
function calDoubts(cur, read) {
  return read.map((hex, i) => {
    if (!hex || !cur[i]) return null;
    const lab = hex2lab(hex), d = dE00(lab, hex2lab(cur[i]));
    if (d <= 10) return null;
    let to = -1, best = d - 4;
    cur.forEach((c, j) => { if (j !== i && c) { const e = dE00(lab, hex2lab(c)); if (e < best) { best = e; to = j; } } });
    return to < 0 ? null : { d, to };
  });
}

/**
 * The patch that gives each marker the colour read on its stroke.
 * @param {MarkerSet} set - the set
 * @param {string[]} nums - the numbers measured, one per row
 * @param {string[]} read - the colour read for each row ('' when none)
 * @param {Set<number>} skip - the rows left out (the doubts that were not confirmed)
 * @returns {{c: Object<string, string>}} the patch (colours by marker key)
 */
function calPatch(set, nums, read, skip) {
  const c = {};
  nums.forEach((n, i) => { if (read[i] && !skip.has(i)) c[set.id + ':' + n] = read[i].toUpperCase(); });
  return { c };
}
