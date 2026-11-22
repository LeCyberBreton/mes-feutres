/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 3b of the photo reader: filling the small holes of solid ink shapes (the number printed inside a swatch).
 */

/**
 * For every hole (a shape of non-ink pixels that does not touch the border of the picture), the ink shape
 * that surrounds it: the largest ink shape among its neighbours.
 * @param {Int32Array} gl - labels of the non-ink shapes
 * @param {Int32Array} il - labels of the ink shapes
 * @param {Component[]} ic - the ink shapes
 * @param {number} n - how many non-ink shapes there are
 * @param {Scan} d - the scan (W, N)
 * @returns {Int32Array} for each hole label, the label of the ink shape around it (0 = none)
 */
function detHoleOwners(gl, il, ic, n, d) {
  const { W, N } = d, owner = new Int32Array(n + 1), area = k => (k ? ic[k - 1].area : 0);
  for (let i = 0; i < N; i++) {
    const h = gl[i]; if (!h) continue;
    for (const j of [i - 1, i + 1, i - W, i + W]) { const k = il[j]; if (k && area(k) > area(owner[h])) owner[h] = k; }
  }
  return owner;
}

/**
 * Fills the holes of a mask, but only the small ones: a hole is filled when it is no bigger than the solid
 * ink shape around it, and covers at most 2 % of the picture. A swatch with a digit in it becomes a whole shape
 * again; the inside of a table cell, of a frame or of a printed letter (a thin line around a large hole) stays
 * empty, and so does the page itself when it lies on a table that is bigger than the page.
 * @param {Uint8Array} ink - the ink mask (not modified)
 * @param {Scan} d - the scan (W, H, N)
 * @returns {Uint8Array} the mask with its small holes filled
 */
function detFillHoles(ink, d) {
  const { W, H, N } = d, out = new Uint8Array(ink), gap = new Uint8Array(N);
  for (let i = 0; i < N; i++) gap[i] = ink[i] ? 0 : 1;
  const I = detComponents(ink, d), G = detComponents(gap, d), owner = detHoleOwners(G.lab, I.lab, I.comps, G.comps.length, d);
  const fill = new Uint8Array(G.comps.length + 1);
  for (const c of G.comps) {
    const edge = c.x0 === 0 || c.y0 === 0 || c.x1 === W - 1 || c.y1 === H - 1, o = owner[c.id];
    if (!edge && o && c.area <= I.comps[o - 1].area && c.area <= 0.02 * N) fill[c.id] = 1;
  }
  for (let i = 0; i < N; i++) if (gap[i] && fill[G.lab[i]]) out[i] = 1;
  return out;
}
