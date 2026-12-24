/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading the colours of a project again at the same places, and telling the paper from a colour.
 */

/**
 * The colours of a project read again where they were first read, for another reading mode. A colour that
 * has no place on the photo and the markers chosen by hand are kept as they are.
 * @param {Object} p - the project
 * @param {number} m - the new reading mode
 * @param {string} white - the reference white of mode HAND ("" otherwise)
 * @returns {Array<Array>} the new list [[hex, marker key, x, y], …]
 */
function pjReread(p, m, white) {
  const det = pjDetFor(m);
  return pjList(p).map(e => {
    if (!Array.isArray(e) || !det || e[2] == null) return e;
    const sm = det.sample(e[2] / 1000, e[3] / 1000);
    return sm ? [pjHexFor(sm, m, white), e[1], e[2], e[3]] : e;
  });
}

/**
 * True when what was read under a tap is the paper (or the background of a screenshot), not a colour.
 * @param {{hex: string, raw: string}} sm - the point, as the photo reader returns it
 * @param {Detection} det - the reading it comes from
 * @returns {boolean}
 */
function pjIsPaper(sm, det) {
  if (det.exact) return !!det.paper && dE00(hex2lab(sm.raw), hex2lab(det.paper)) < 3;
  return dE00(hex2lab(sm.hex), hex2lab('FFFFFF')) < 5;
}
