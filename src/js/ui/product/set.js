/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The set shown in a product sheet and its colour family counts.
 */

/**
 * The set shown by a product sheet.
 * @param {Layer} L - the sheet (layer) the function works on
 * @returns {?MarkerSet}
 */
function curSet(L) {
  const P = M.pmap[L.props.pid]; if (!P) return null;
  const s = M.smap[L.props.sid];
  return s && s.pid === P.id ? s : (P.sets[0] || null);
}

/**
 * How many markers of a set fall in each colour family (cached).
 * @param {MarkerSet} set - the set
 * @returns {Object}
 */
function famCounts(set) {
  if (set.fc) return set.fc;
  const fc = {};
  for (const n of set.list) { const c = mInfo(set, n).color; if (c) { const f = famOf(c); fc[f] = (fc[f] || 0) + 1; } }
  return (set.fc = fc);
}
