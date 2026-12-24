/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The zones of a face, drawn from the photo itself and not from the steps between two
 * markers: a dimple stays, a cheek is not cut into patches.
 */

/**
 * First cut: neighbouring pixels whose smoothed colours fall in the same small cell of Lab. The
 * teeth are kept apart from the lips, and each pupil, iris and reflection is one zone.
 * @param {Object} st state (rgb, part, cls, w, h)
 * @returns {{id: Int32Array, Z: number}} zone per pixel (-1 outside the faces), number of zones
 */
function mysFaceCells(st) {
  const w = st.w, n = w * st.h, key = new Int32Array(n).fill(-1), id = new Int32Array(n).fill(-1);
  const q = (v) => Math.round(v / 2.5) + 60, todo = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    if (!st.part[i]) continue;
    const c = mysLab(st.rgb[3 * i], st.rgb[3 * i + 1], st.rgb[3 * i + 2]);
    const lab = ((q(c[0]) * 128 + q(c[1])) * 128 + q(c[2])) * 2 + 10;
    key[i] = st.cls[i] > 6 ? st.cls[i] : lab + (st.cls[i] === 6 ? 1 : 0);
  }
  let Z = 0;
  for (let a = 0; a < n; a++) {
    if (key[a] < 0 || id[a] >= 0) continue;
    let t = 1;
    todo[0] = a;
    id[a] = Z;
    const see = (j) => { if (id[j] < 0 && key[j] === key[a]) { id[j] = Z; todo[t++] = j; } };
    while (t) {
      const i = todo[--t], x = i % w;
      if (x) see(i - 1);
      if (x < w - 1) see(i + 1);
      if (i >= w) see(i - w);
      if (i + w < n) see(i + w);
    }
    Z++;
  }
  return { id, Z };
}

/**
 * What is known of each zone: size, weight, colour of the photo, borders with its neighbours.
 * @param {Object} st state (flab, cls, w, h)
 * @param {Int32Array} id zone per pixel (-1: none)
 * @param {number} Z number of zones
 * @returns {{area: Float64Array, wt: Float64Array, sum: Float64Array, nb: Map<number, number>[]}}
 *   pixels, total weight, sums of L, a and b, and shared border by neighbour
 */
function mysFaceZones(st, id, Z) {
  const w = st.w, n = id.length, area = new Float64Array(Z), wt = new Float64Array(Z);
  const sum = new Float64Array(3 * Z), nb = Array.from({ length: Z }, () => new Map());
  const W = mysFaceSettings().weight;
  const touch = (a, b) => {
    if (a === b || a < 0 || b < 0) return;
    nb[a].set(b, (nb[a].get(b) || 0) + 1);
    nb[b].set(a, (nb[b].get(a) || 0) + 1);
  };
  for (let i = 0; i < n; i++) {
    const z = id[i];
    if (z < 0) continue;
    area[z]++;
    wt[z] += W[st.cls[i]];
    for (let c = 0; c < 3; c++) sum[3 * z + c] += st.flab[3 * i + c];
    if ((i + 1) % w) touch(z, id[i + 1]);
    if (i + w < n) touch(z, id[i + w]);
  }
  return { area, wt, sum, nb };
}
