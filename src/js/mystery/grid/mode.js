/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file 3 x 3 majority filter on a label map (removes isolated pixels and 1 px lines).
 */

/**
 * Replace a label by the most frequent one of its 3 x 3 window when that one has 5 votes or more.
 * @param {Uint8Array} lab label per pixel (left untouched)
 * @param {number} w width
 * @param {number} h height
 * @param {number} passes number of passes
 * @returns {Uint8Array} filtered labels (a new array unless passes is 0)
 */
function mysMode(lab, w, h, passes) {
  let src = lab, dst = new Uint8Array(lab.length);
  const cnt = new Uint8Array(256), nb = new Uint8Array(9);
  for (let pass = 0; pass < passes; pass++) {
    for (let y = 0; y < h; y++) {
      const r0 = Math.max(0, y - 1) * w, r1 = y * w, r2 = Math.min(h - 1, y + 1) * w;
      for (let x = 0; x < w; x++) {
        const xa = x > 0 ? x - 1 : 0, xb = x < w - 1 ? x + 1 : w - 1;
        nb[0] = src[r0 + xa]; nb[1] = src[r0 + x]; nb[2] = src[r0 + xb];
        nb[3] = src[r1 + xa]; nb[4] = src[r1 + x]; nb[5] = src[r1 + xb];
        nb[6] = src[r2 + xa]; nb[7] = src[r2 + x]; nb[8] = src[r2 + xb];
        for (let k = 0; k < 9; k++) cnt[nb[k]]++;
        let best = nb[4], bc = cnt[best];
        for (let k = 0; k < 9; k++) {
          if (cnt[nb[k]] > bc) { bc = cnt[nb[k]]; best = nb[k]; }
        }
        for (let k = 0; k < 9; k++) cnt[nb[k]] = 0;
        dst[r1 + x] = bc >= 5 ? best : nb[4];
      }
    }
    const t = src;
    src = dst;
    dst = t === lab ? new Uint8Array(lab.length) : t;
  }
  return src;
}
