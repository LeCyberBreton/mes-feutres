/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 6 of the stroke reader: keeping the shapes that look like a stroke or a small patch of felt-tip.
 */

/**
 * Keeps the shapes that are thick enough and not tiny, that do not touch the edge of the picture (the table around the sheet does)
 * and that are not much smaller than the strokes: a shape under a quarter of the median of the largest ones is dust or paper grain.
 * Unlike the swatches, strokes can be long and thin, and at any angle.
 * @param {Component[]} comps - shapes from detComponents()
 * @param {Scan} d - the scan (W, H, N and the scale s)
 * @param {number} [expect] - how many strokes are expected, when known
 * @returns {Component[]} the strokes, each with its thickness th (in working pixels) added
 */
function detKeepStrokes(comps, d, expect) {
  const { W, H, N, s } = d, minT = Math.max(2, 3 * s), edge = c => c.x0 === 0 || c.y0 === 0 || c.x1 === W - 1 || c.y1 === H - 1;
  const cand = comps.filter(c => {
    c.th = c.area / Math.hypot(c.bw, c.bh);
    return !edge(c) && c.th >= minT && c.area >= 150 * s * s && Math.max(c.bw, c.bh) <= 0.7 * W && c.area <= 0.08 * N;
  });
  const top = cand.map(c => c.area).sort((a, b) => b - a).slice(0, Math.max(3, expect || 3)), med = top[top.length >> 1] || 0;
  return cand.filter(c => c.area >= 0.25 * med);
}

/**
 * The inner part of the strokes, where the colour of the ink is read: the strokes eroded again by a quarter of their thickness, so that the
 * pixels where the ink fades into the paper at the edges are left out. A stroke that would vanish keeps all its pixels.
 * @param {Uint8Array} er - the eroded ink mask
 * @param {Int32Array} lab - labels of its shapes (from detComponents())
 * @param {Component[]} kept - the strokes, with their thickness th
 * @param {Scan} d - the scan
 * @returns {Int32Array} the labels again, 0 outside the inner parts
 */
function detStrokeInterior(er, lab, kept, d) {
  const th = kept.map(c => c.th).sort((a, b) => a - b), re = Math.min(8, Math.round(0.25 * (th[th.length >> 1] || 0)));
  const inner = re ? detErode(er, Object.assign({}, d, { re })) : er, out = new Int32Array(d.N), seen = new Set();
  for (let i = 0; i < d.N; i++) if (inner[i] && lab[i]) { out[i] = lab[i]; seen.add(lab[i]); }
  for (let i = 0; i < d.N; i++) if (lab[i] && !seen.has(lab[i])) out[i] = lab[i];
  return out;
}
