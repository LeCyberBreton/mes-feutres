/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file How sure the proposal for a colour is: the second choice, and whether it comes as close as the first.
 */

/** Two markers that are not told apart by the colour read when the second is less than this farther away (CIEDE2000). */
const PJ_CLOSE = { photo: 1.5, exact: 0.8 };

/** Two markers closer to each other than this (CIEDE2000) are interchangeable: no need to choose. */
const PJ_TWIN = 3;

/**
 * The second choice for a colour, and what it means for the first one: when two markers that do not look
 * alike are nearly as close to the colour read, the proposal is a hesitation (conf "close").
 * @param {{m: Marker, d: number}} use - the marker proposed
 * @param {Array<{m: Marker, d: number}>} ok - the markers you still have, nearest first
 * @param {boolean} exact - the colour was read exactly
 * @returns {{alt: ?Object, gap: number, sep: number, conf: string}} alt: second choice; gap: how much farther than the first it is; sep: distance between the two markers; conf: "sure" or "close"
 */
function pjConfidence(use, ok, exact) {
  const alt = ok.find(c => c.m.key !== use.m.key && c.d >= use.d) || null;
  if (!alt) return { alt: null, gap: 99, sep: 0, conf: 'sure' };
  const gap = alt.d - use.d, sep = dE00(hex2lab(use.m.color), hex2lab(alt.m.color));
  return { alt, gap, sep, conf: gap < PJ_CLOSE[exact ? 'exact' : 'photo'] && sep > PJ_TWIN ? 'close' : 'sure' };
}
