/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file 5- or 6-bit-per-channel colour histogram with the mean Lab value of each occupied bin.
 */

/**
 * Count pixels per colour cell (5 or 6 bits per channel) and keep only the occupied cells.
 * @param {Uint8ClampedArray} rgb interleaved RGB bytes
 * @param {number} n number of pixels
 * @param {number} [bits] bits per channel (5 by default; 6 splits dark and close colours finer)
 * @returns {{m: number, cnt: Float64Array, lab: Float32Array, slot: Int32Array, bits: number}}
 *   occupied bins: pixel count, mean Lab (3 per bin), the cell → bin index map (-1 when empty)
 *   and the bits per channel (mysAssign uses the same cells)
 */
function mysHist(rgb, n, bits) {
  const b = bits || 5, sh = 8 - b, N = 1 << (3 * b), cnt = new Uint32Array(N);
  const sr = new Uint32Array(N), sg = new Uint32Array(N), sb = new Uint32Array(N);
  for (let i = 0, p = 0; i < n; i++, p += 3) {
    const k = ((rgb[p] >> sh) << (2 * b)) | ((rgb[p + 1] >> sh) << b) | (rgb[p + 2] >> sh);
    cnt[k]++;
    sr[k] += rgb[p];
    sg[k] += rgb[p + 1];
    sb[k] += rgb[p + 2];
  }
  const slot = new Int32Array(N).fill(-1);
  let m = 0;
  for (let k = 0; k < N; k++) if (cnt[k]) slot[k] = m++;
  const c = new Float64Array(m), lab = new Float32Array(3 * m);
  for (let k = 0; k < N; k++) {
    const j = slot[k];
    if (j < 0) continue;
    const q = cnt[k], t = mysLab(sr[k] / q, sg[k] / q, sb[k] / q);
    c[j] = q;
    lab[3 * j] = t[0];
    lab[3 * j + 1] = t[1];
    lab[3 * j + 2] = t[2];
  }
  return { m, cnt: c, lab, slot, bits: b };
}
