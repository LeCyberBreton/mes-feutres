/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Free radius and best number position of every zone (pole of inaccessibility).
 */

/**
 * For each zone, find the widest point: the centre of the plateau of near-maximal distance.
 * @param {Int32Array} zid zone id per pixel
 * @param {Float32Array} d distance map from mysDist
 * @param {number} Z number of zones
 * @param {number} w width
 * @param {number} h height
 * @returns {{r: Float32Array, at: Int32Array}} free radius in pixels (border included) and the
 *   pixel index of the number centre, per zone
 */
function mysPeaks(zid, d, Z, w, h) {
  const n = w * h, mx = new Float32Array(Z), at = new Int32Array(Z).fill(-1);
  for (let i = 0; i < n; i++) {
    const z = zid[i];
    if (at[z] < 0 || d[i] > mx[z]) { mx[z] = d[i]; at[z] = i; }
  }
  const sx = new Float64Array(Z), sy = new Float64Array(Z), c = new Int32Array(Z);
  for (let i = 0; i < n; i++) {
    const z = zid[i];
    if (d[i] >= 0.92 * mx[z]) { sx[z] += i % w; sy[z] += (i / w) | 0; c[z]++; }
  }
  const r = new Float32Array(Z);
  for (let z = 0; z < Z; z++) {
    r[z] = mx[z] + 0.5;
    const i = Math.round(sy[z] / c[z]) * w + Math.round(sx[z] / c[z]);
    if (zid[i] === z && d[i] >= 0.85 * mx[z]) at[z] = i;
  }
  return { r, at };
}
