/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Nearest markers to a colour across every set (CIEDE2000) and the wording of the distance.
 */

/**
 * Index of every marker that has a colour, with its Lab value (cached in M.idx).
 * @returns {Array<{m: Marker, lab: number[]}>}
 */
function colIndex() {
  if (M.idx) return M.idx;
  const a = [];
  for (const P of M.prods) for (const s of P.sets) for (const n of s.list) { const m = mInfo(s, n); if (m.color) a.push({ m, lab: hex2lab(m.color) }); }
  return (M.idx = a);
}

/**
 * The markers closest to a colour (CIEDE2000), nearest first.
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @param {{skip?: string, stock?: boolean, kind?: string, kinds?: string[], type?: string, notType?: string, pool?: string, max?: number, n?: number}} [o] - skip: a key to leave out; stock: only markers you still have; kind: only markers of that kind (see MKINDS); kinds: only markers of one of these kinds; type: only markers of sets of that type (see MTYPES); notType: leave out the markers of sets of that type; pool: "own" (your sets, the default), "gone" (the sets you do not have: what you could buy) or "all"; max: largest distance; n: how many (default 5)
 * @returns {Array<{m: Marker, d: number}>}
 */
function nearest(hex, o) {
  o = o || {};
  const lab = hex2lab(hex), out = [];
  const pool = o.pool === 'gone' ? goneIndex() : o.pool === 'all' ? colIndex().concat(goneIndex()) : colIndex();
  for (const e of pool) {
    if ((o.skip && e.m.key === o.skip) || (o.stock && e.m.o && !e.m.set.gone) || (o.kind && e.m.set.product.kind !== o.kind) || (o.kinds && !o.kinds.includes(e.m.set.product.kind)) || (o.type && e.m.set.type !== o.type) || (o.notType && e.m.set.type === o.notType)) continue;
    const d = dE00(lab, e.lab);
    if (o.max != null && d > o.max) continue;
    out.push({ m: e.m, d });
  }
  out.sort((a, b) => a.d - b.d);
  return out.slice(0, o.n || 5);
}

/**
 * The word for a colour distance, from « Quasi identique » to « Différent ».
 * @param {number} d - CIEDE2000 distance
 * @returns {string}
 */
const closeWord = d => d <= 3 ? T('Quasi identique') : d <= 6 ? T('Très proche') : d <= 10 ? T('Proche') : d <= 16 ? T('À peu près') : T('Différent');
