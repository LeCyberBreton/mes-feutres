/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The markers of the « Visages » mode, chosen in two rounds: first the shades of the faces,
 * close to each other, then the scene with the places left.
 */

/**
 * Share of the colours the faces may take, smallest distance (CIEDE2000) between two of their
 * markers, and between two markers of the scene.
 * @returns {{share: number, sep: number, scene: number}} settings
 */
function mysFaceShares() {
  return { share: 0.6, sep: 1.2, scene: 3 };
}

/**
 * The colours of a part of the photo, with a weight for each.
 * @param {Object} st state (rgb, w, h, o)
 * @param {function(number): number} weight weight of a pixel (0 = not in this part)
 * @returns {{h: Object, w: Float64Array, lab: Float32Array, m: number}} histogram, and its
 *   heaviest colours with their weights
 */
function mysFaceColours(st, weight) {
  const n = st.w * st.h, at = [];
  for (let i = 0; i < n; i++) if (weight(i)) at.push(i);
  const rgb = new Uint8ClampedArray(at.length * 3), b = st.o.histBits, sh = 8 - b;
  at.forEach((i, j) => { for (let c = 0; c < 3; c++) rgb[3 * j + c] = st.rgb[3 * i + c]; });
  const h = mysHist(rgb, at.length, b), sum = new Float64Array(h.m);
  at.forEach((i, j) => {
    const p = 3 * j,
      k = ((rgb[p] >> sh) << (2 * b)) | ((rgb[p + 1] >> sh) << b) | (rgb[p + 2] >> sh);
    sum[h.slot[k]] += weight(i);
  });
  const ord = Array.from(sum.keys()).sort((p, q) => sum[q] - sum[p]).slice(0, 2500),
    lab = new Float32Array(ord.length * 3);
  ord.forEach((k, j) => lab.set(h.lab.subarray(3 * k, 3 * k + 3), 3 * j));
  return { h, w: Float64Array.from(ord, (k) => Math.pow(sum[k], st.o.rare)), lab, m: ord.length };
}

/**
 * Choose markers one by one, each time the one that lowers the error most.
 * @param {Object} q colours from mysFaceColours
 * @param {Array} cat catalogue
 * @param {{max: number, sep: number, gain: number, free: Set, first: number[]}} o most markers,
 *   smallest distance between two, smallest share of the error a marker must remove; free: markers
 *   already on the page (they do not count in max); first: markers taken at once
 * @returns {number[]} catalogue indices
 */
function mysFaceGreedy(q, cat, o) {
  const m = q.m, n = cat.length, D = new Float32Array(n * m), cur = new Float32Array(m).fill(100),
    out = [];
  for (let j = 0; j < n; j++) {
    const c = cat[j].lab;
    for (let i = 0; i < m; i++) D[j * m + i] = mysDe00(c[0], c[1], c[2], q.lab[3 * i],
      q.lab[3 * i + 1], q.lab[3 * i + 2]);
  }
  const dead = new Uint8Array(n);
  let left = o.max, all = q.w.reduce((a, b) => a + 100 * b, 0);
  const take = (j) => {
    out.push(j);
    if (!o.free.has(j)) left--;
    all = 0;
    for (let i = 0, r = j * m; i < m; i++) {
      if (D[r + i] < cur[i]) cur[i] = D[r + i];
      all += q.w[i] * cur[i];
    }
  };
  for (const j of (o.first || []).slice(0, o.max >> 1)) { take(j); dead[j] = 1; }
  for (;;) {
    let best = -1, bg = 0;
    for (let j = 0; j < n; j++) {
      const free = o.free.has(j);
      if (dead[j] || (!left && !free)) continue;
      let g = 0;
      for (let i = 0, r = j * m; i < m; i++) { const d = cur[i] - D[r + i];
      if (d > 0) g += q.w[i] * d; }
      if (free) g *= 1.25;
      /* a marker already out is better than one more */
      if (g > bg) { bg = g; best = j; }
    }
    if (best < 0 || (out.length > 3 && bg < o.gain * all)) return out;
    take(best);
    for (let j = 0; j < n; j++) if (!dead[j] && mysTooClose(cat, [best], j, o.sep)) dead[j] = 1;
  }
}
