/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Greedy facility-location choice of markers (largest error reduction first).
 */

/**
 * True when candidate `j` is too close (CIEDE2000 below `sep`) to an already chosen marker.
 * @param {Array} cat catalogue
 * @param {number[]} chosen chosen indices
 * @param {number} j candidate index
 * @param {number} sep minimal distance between two chosen markers
 * @returns {boolean} whether the candidate must be skipped
 */
function mysTooClose(cat, chosen, j, sep) {
  const a = cat[j].lab;
  return chosen.some((k) => {
    const b = cat[k].lab;
    return mysDe00(a[0], a[1], a[2], b[0], b[1], b[2]) < sep;
  });
}

/**
 * Swap refinement (as in k-medoids): replace each chosen marker by the candidate that lowers
 * the weighted colour error most, until no swap helps (at most 3 passes). The greedy start
 * can waste a pick, for example a grey that is later made redundant.
 * @param {Float32Array} D cost matrix from mysPick
 * @param {Float64Array} w weight of every picture colour
 * @param {Array} cat catalogue
 * @param {number[]} out chosen indices, modified in place
 * @param {Object} o options (minSep)
 */
function mysRefine(D, w, cat, out, o) {
  const n = cat.length, m = w.length, rest = new Float32Array(m);
  for (let pass = 0, moved = true; moved && pass < 3; pass++) {
    moved = false;
    for (let p = 0; p < out.length; p++) {
      rest.fill(100);
      out.forEach((c, q) => {
        if (q === p) return;
        for (let i = 0, r = c * m; i < m; i++) if (D[r + i] < rest[i]) rest[i] = D[r + i];
      });
      const others = out.filter((_, q) => q !== p);
      const cost = (j) => {
        let t = 0;
        for (let i = 0, r = j * m; i < m; i++) t += w[i] * Math.min(rest[i], D[r + i]);
        return t;
      };
      let best = out[p], bc = cost(best) * 0.9999;
      for (let j = 0; j < n; j++) {
        if (out.includes(j) || mysTooClose(cat, others, j, o.minSep)) continue;
        const c = cost(j);
        if (c < bc) { bc = c; best = j; }
      }
      if (best !== out[p]) { out[p] = best; moved = true; }
    }
  }
}

/**
 * Pick markers one by one, each time the one that lowers the weighted colour error most.
 * @param {Float32Array} D cost matrix, row j = marker j, column i = picture colour i
 * @param {Float64Array} w weight of every picture colour
 * @param {Array} cat catalogue
 * @param {Object} o options (colors, minColors, minSep, minGain)
 * @returns {number[]} chosen catalogue indices
 */
function mysGreedy(D, w, cat, o) {
  const n = cat.length, m = w.length, cur = new Float32Array(m).fill(100);
  const taken = new Uint8Array(n), out = [];
  let total = 0;
  for (let i = 0; i < m; i++) total += w[i] * cur[i];
  while (out.length < Math.min(o.colors, n)) {
    let best = -1, bestGain = 0;
    for (let j = 0; j < n; j++) {
      if (taken[j] || mysTooClose(cat, out, j, o.minSep)) continue;
      let gain = 0;
      for (let i = 0, r = j * m; i < m; i++) {
        const d = cur[i] - D[r + i];
        if (d > 0) gain += w[i] * d;
      }
      if (gain > bestGain) { bestGain = gain; best = j; }
    }
    if (best < 0 || (out.length >= o.minColors && bestGain < o.minGain * total)) break;
    taken[best] = 1;
    out.push(best);
    for (let i = 0, r = best * m; i < m; i++) if (D[r + i] < cur[i]) cur[i] = D[r + i];
  }
  mysRefine(D, w, cat, out, o);
  return out;
}
