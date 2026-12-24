/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file How the colours of a project were read: automatic white balance, none, a white chosen by hand, or exactly.
 */

/** The reading modes, stored in the field m of a project (a project without that field was read with AUTO). */
const PJ_MODE = { AUTO: 0, NONE: 1, HAND: 2, EXACT: 3 };

/**
 * The reading mode of a project.
 * @param {Object} p - the project
 * @returns {number} a value of PJ_MODE
 */
const pjMode = p => (p && p.m >= 1 && p.m <= 3 ? p.m | 0 : PJ_MODE.AUTO);

/**
 * The colour to keep for a point read on the picture, according to the reading mode: the corrected one
 * (AUTO), the colour as photographed (NONE, EXACT) or the colour corrected with the white pointed by hand.
 * @param {{hex: string, raw: string}} sm - the point, as the photo reader returns it
 * @param {number} m - reading mode
 * @param {string} [white] - the reference white of mode HAND, "RRGGBB"
 * @returns {string} "RRGGBB"
 */
function pjHexFor(sm, m, white) {
  if (m === PJ_MODE.NONE || m === PJ_MODE.EXACT) return sm.raw;
  if (m === PJ_MODE.HAND && isHex(white)) return whiteBalance(sm.raw, white);
  return sm.hex;
}

/**
 * True when the picture of the open project is still in memory, so that its colours can be read again.
 * @param {Object} p - the project
 * @returns {boolean}
 */
const pjCanRead = p => !!(p && PJ.id === p.id && PJ.cv);
