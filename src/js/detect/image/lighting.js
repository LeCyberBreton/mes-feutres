/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Removing the lighting: three rounds of « estimate the paper, divide by it ».
 */

/**
 * Three rounds: estimate the local paper colour, normalise the photo, then (twice) redefine « paper-like »
 * as « close to white once the lighting is removed », which finds the paper more precisely each time.
 * @param {Scan} d - the scan
 * @param {number[]} p0 - global paper colour
 * @param {Uint8Array} mask - paper-like pixels (updated in place)
 * @returns {{R: Float32Array, G: Float32Array, B: Float32Array}} the normalised planes (paper = 1)
 */
function detRemoveLighting(d, p0, mask) {
  const N = d.N, g = detGrid(d, p0), n = { R: new Float32Array(N), G: new Float32Array(N), B: new Float32Array(N) };
  const lab0 = lin2lab(1, 1, 1);
  for (let it = 0; it < 3; it++) {
    detLocalPaper(d, g, mask);
    detNormalise(d, g, n);
    if (it < 2) for (let i = 0; i < N; i++) {
      const l = lin2lab(Math.min(1.4, n.R[i]), Math.min(1.4, n.G[i]), Math.min(1.4, n.B[i])), dl = l[0] - lab0[0], da = l[1], db = l[2];
      mask[i] = (dl * dl + da * da + db * db) < 64 ? 1 : 0;
    }
  }
  return n;
}
