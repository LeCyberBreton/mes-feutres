/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Quoi acheter » : the fewest sets of the catalogue that would cover the colours of a project that your markers do not cover.
 */

/**
 * The largest distance for which a marker covers a colour of a project: « proche » on a photo, « très proche » on an exact colour.
 * @param {boolean} exact - the colour was read exactly (screenshot or PDF page)
 * @returns {number} CIEDE2000 distance
 */
const pjOkDist = exact => exact ? 6 : 9;

/**
 * The colours that no marker of yours covers well enough (a marker picked by hand always counts as covering).
 * @param {Array<Object>} rows - rows from pjRows()
 * @returns {Array<Object>} some of them
 */
const pjGaps = rows => rows.filter(r => !(r.use && (r.pick || r.use.d <= pjOkDist(r.exact))));

/**
 * For each set you do not have (of the kind of the project), the markers that cover the colours your own markers leave open.
 * @param {Array<Object>} gaps - rows from pjGaps()
 * @param {string[]} kinds - the kinds of marker of the project ([] for any)
 * @returns {Map<MarkerSet, Map<number, {r: Object, m: Marker, d: number}>>} per set: the best marker for each colour it covers (by row index)
 */
function pjCoverage(gaps, kinds) {
  const cover = new Map();
  for (const r of gaps) for (const x of nearest(r.hex, { pool: 'gone', kinds: kinds.length ? kinds : undefined, notType: TYPE_GLIT, max: pjOkDist(r.exact), n: 600 })) {
    const s = x.m.set; if (s.custom) continue;
    if (!cover.has(s)) cover.set(s, new Map());
    if (!cover.get(s).has(r.i)) cover.get(s).set(r.i, { r, m: x.m, d: x.d });          /* nearest first: the first marker found is the best */
  }
  return cover;
}

/**
 * What to buy to cover a project: sets chosen one after the other, each time the one that covers the most colours still open
 * (the closest markers in a tie), three sets at most.
 * @param {Object} p - the project
 * @param {Array<Object>} rows - rows from pjRows()
 * @returns {{gaps: Object[], picks: Array<{set: MarkerSet, hits: Array<{r: Object, m: Marker, d: number}>}>, left: Object[]}} the colours not covered, the sets to buy with what each covers, the colours no set covers
 */
function pjBuyPlan(p, rows) {
  const gaps = pjGaps(rows), cover = pjCoverage(gaps, pjGroups(p)), open = new Set(gaps.map(r => r.i)), picks = [];
  while (open.size && picks.length < 3) {
    let top = null, best = 0;
    for (const [s, c] of cover) {
      let n = 0, sum = 0;
      for (const [i, x] of c) if (open.has(i)) { n++; sum += x.d; }
      if (n && n * 1000 - sum > best) { top = s; best = n * 1000 - sum; }
    }
    if (!top) break;
    const hits = Array.from(cover.get(top)).filter(([i]) => open.has(i)).map(e => e[1]);
    hits.forEach(h => open.delete(h.r.i)); cover.delete(top);
    picks.push({ set: top, hits });
  }
  return { gaps, picks, left: gaps.filter(r => open.has(r.i)) };
}
