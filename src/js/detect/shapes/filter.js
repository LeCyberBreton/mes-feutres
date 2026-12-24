/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 6 of the photo reader: keeping only the shapes that look like printed swatches.
 */

/**
 * Keeps compact filled shapes of a similar size: the densest group of sizes (all within × 1.6), then
 * sizes between 0.6 and 1.7 × the median of the group, then drops shapes that sit on another kept
 * shape. Fewer than three shapes means « no palette on this photo ».
 * @param {Component[]} comps - shapes from detComponents()
 * @param {Scan} d - the scan (W and the scale s)
 * @returns {Component[]} the swatches (empty when there are fewer than three)
 */
function detKeepSwatches(comps, d) {
  const { W, s } = d, minD = Math.max(4, Math.round(5 * s)), maxD = 0.4 * W;
  const cand = comps.filter(c => c.area >= 20 && c.bw >= minD && c.bh >= minD && c.bw <= maxD && c.bh <= maxD && c.area / (c.bw * c.bh) >= 0.58 && c.bw / c.bh >= 0.34 && c.bw / c.bh <= 3);
  let kept = [];
  if (cand.length >= 3) {
    cand.forEach(c => { c.sz = Math.sqrt(c.area); });
    cand.sort((a, b) => a.sz - b.sz);
    let best = 0, bi = 0;
    for (let i = 0; i < cand.length; i++) {
      let j = i; while (j < cand.length && cand[j].sz <= cand[i].sz * 1.6) j++;
      if (j - i > best || (j - i === best && cand[i].sz > cand[bi].sz)) { best = j - i; bi = i; }
    }
    let j = bi; while (j < cand.length && cand[j].sz <= cand[bi].sz * 1.6) j++;
    const grp = cand.slice(bi, j), msz = grp[grp.length >> 1].sz;
    kept = cand.filter(c => c.sz >= msz * 0.6 && c.sz <= msz * 1.7);
    kept.sort((a, b) => b.area - a.area);
    const out = [];
    for (const c of kept) if (!out.some(o => Math.abs(o.cx - c.cx) < 0.45 * Math.max(o.bw, c.bw) && Math.abs(o.cy - c.cy) < 0.45 * Math.max(o.bh, c.bh))) out.push(c);
    kept = out;
  }
  return kept.length < 3 ? [] : kept;
}
