/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The marker of each zone of a face, all chosen together: close to the colour of the zone,
 * and as different from the markers around as the photo is. Chosen one by one, two neighbouring
 * shades of skin can get an orange and a green-grey marker, both « close »: that is what made the
 * skin look stained.
 */

/**
 * Class most of the pixels of each zone belong to.
 * @param {Object} st state (cls)
 * @param {Int32Array} id zone per pixel
 * @param {number} Z number of zones
 * @returns {Uint8Array} class per zone
 */
function mysFaceKind(st, id, Z) {
  const c = new Uint32Array(10 * Z), out = new Uint8Array(Z);
  for (let i = 0; i < id.length; i++) if (id[i] >= 0) c[10 * id[i] + st.cls[i]]++;
  for (let i = 0; i < c.length; i++) {
    const z = (i / 10) | 0;
    if (c[i] > c[10 * z + out[z]]) out[z] = i % 10;
  }
  return out;
}

/**
 * Colour of each zone in the photo. Eyes and teeth: only from their own pixels, not from the
 * shadow of the lips or lashes that joined them.
 * @param {Object} st state (cls, flab)
 * @param {Int32Array} id zone per pixel
 * @param {Object} q zones from mysFaceZones
 * @param {Uint8Array} kind class per zone
 * @returns {Float64Array} L, a, b per zone
 */
function mysFaceMeans(st, id, q, kind) {
  const u = q.sum.map((v, i) => v / (q.area[(i / 3) | 0] || 1)), n = new Uint32Array(kind.length);
  for (let i = 0; i < id.length; i++) {
    const z = id[i];
    if (z < 0 || kind[z] < 5 || st.cls[i] !== kind[z]) continue;
    n[z]++;
    for (let c = 0; c < 3; c++) u[3 * z + c] += (st.flab[3 * i + c] - u[3 * z + c]) / n[z];
  }
  kind.forEach((k, z) => {                /* a pupil is black: a soft photo makes it too light */
    if (k === 7) for (let c = 0; c < 3; c++) u[3 * z + c] *= 0.5;
  });
  return u;
}

/**
 * Choose the markers and write them in st.lab.
 * @param {Object} st state (lab, pal, own, flab, cls)
 * @param {Int32Array} id zone per pixel (-1: not a face)
 * @param {number} Z number of zones
 */
function mysFaceMark(st, id, Z) {
  const own = st.own[0], K = own.length, P = own.map((k) => st.pal[k].lab);
  const D = new Float32Array(Z * K);
  const { pair, hue } = mysFaceSettings();
  const q = mysFaceZones(st, id, Z), kind = mysFaceKind(st, id, Z);
  const u = mysFaceMeans(st, id, q, kind), m = new Uint8Array(Z);
  for (let z = 0; z < Z; z++) {
    for (let k = 0; k < K; k++) {
      D[z * K + k] = mysDe00(u[3 * z], u[3 * z + 1], u[3 * z + 2], P[k][0], P[k][1], P[k][2]);
      if (D[z * K + k] < D[z * K + m[z]]) m[z] = k;
    }
  }
  const near = Float32Array.from(m, (k, z) => D[z * K + k]);
  const cost = (z, k) => {
    let e = 0, all = 0;
    for (const [y, len] of q.nb[z]) {
      let d = 0;
      for (let c = 0; c < 3; c++) {
        d += (c ? hue : 1) * (P[k][c] - P[m[y]][c] - u[3 * z + c] + u[3 * y + c]) ** 2;
      }
      e += len * Math.min(d, 400);
      all += len;
    }
    return D[z * K + k] ** 2 + (pair[kind[z]] * e) / (all || 1);
  };
  for (let pass = 0, moved = 1; moved && pass < 12; pass++) {
    moved = 0;
    for (let z = 0; z < Z; z++) {
      let best = m[z], low = cost(z, best) - 1e-6;
      for (let k = 0; k < K; k++) {
        if (D[z * K + k] > near[z] + 12) continue;
        const c = cost(z, k);
        if (c < low) { low = c; best = k; }
      }
      if (best !== m[z]) { m[z] = best; moved++; }
    }
  }
  for (let i = 0; i < id.length; i++) if (id[i] >= 0) st.lab[i] = own[m[id[i]]];
}
