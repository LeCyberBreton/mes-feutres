/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file 5-bit-per-channel colour histogram with the mean Lab value of each occupied bin.
 */

/**
 * Count pixels per 5-bit colour cell and keep only the occupied cells.
 * @param {Uint8ClampedArray} rgb interleaved RGB bytes
 * @param {number} n number of pixels
 * @returns {{m: number, cnt: Float64Array, lab: Float32Array, slot: Int32Array}} occupied
 *   bins: pixel count, mean Lab (3 per bin) and the cell → bin index map (-1 when empty)
 */
function mysHist(rgb, n) {
  const cnt = new Uint32Array(32768), sr = new Uint32Array(32768);
  const sg = new Uint32Array(32768), sb = new Uint32Array(32768);
  for (let i = 0, p = 0; i < n; i++, p += 3) {
    const k = ((rgb[p] >> 3) << 10) | ((rgb[p + 1] >> 3) << 5) | (rgb[p + 2] >> 3);
    cnt[k]++;
    sr[k] += rgb[p];
    sg[k] += rgb[p + 1];
    sb[k] += rgb[p + 2];
  }
  const slot = new Int32Array(32768).fill(-1);
  let m = 0;
  for (let k = 0; k < 32768; k++) if (cnt[k]) slot[k] = m++;
  const c = new Float64Array(m), lab = new Float32Array(3 * m);
  for (let k = 0; k < 32768; k++) {
    const j = slot[k];
    if (j < 0) continue;
    const q = cnt[k], t = mysLab(sr[k] / q, sg[k] / q, sb[k] / q);
    c[j] = q;
    lab[3 * j] = t[0];
    lab[3 * j + 1] = t[1];
    lab[3 * j + 2] = t[2];
  }
  return { m, cnt: c, lab, slot };
}
