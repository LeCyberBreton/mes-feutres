/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The sets an export covers.
 */

/**
 * The sets an export covers: all of them, or only the one the sheet was opened from.
 * @param {Layer} L - the sheet (layer) the function works on
 * @returns {MarkerSet[]}
 */
function exportSets(L) {
  const out = [];
  for (const P of M.prods) for (const s of P.sets) if (s.list.length && (!L.props.sid || L.props.all || s.id === L.props.sid)) out.push(s);
  return out;
}
