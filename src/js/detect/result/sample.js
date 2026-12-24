/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Manual reading: the colour under a tap on the photo, with the same corrections.
 */

/**
 * Builds sample(xn, yn, rn): median colour of a small disc around a point of the photo, in the normalised
 * photo (hex) and in the raw photo (raw).
 * @param {Scan} d - the scan (W, H, planes and normalised planes)
 * @param {number} rad - default radius (median swatch radius)
 * @returns {function(number, number, number=): ?{hex: string, raw: string}} the reader; null when the disc is empty
 */
function detSampler(d, rad) {
  const { W, H, R, G, B, nR, nG, nB } = d;
  return (xn, yn, rn) => {
    const cx = Math.round(xn * (W - 1)), cy = Math.round(yn * (H - 1)), rr = Math.max(2, Math.round(rn != null ? rn * W : rad * 0.5));
    const a = [], b = [], c = [], r0 = [], g0 = [], b0 = [];
    for (let y = Math.max(0, cy - rr); y <= Math.min(H - 1, cy + rr); y++) for (let x = Math.max(0, cx - rr); x <= Math.min(W - 1, cx + rr); x++) {
      if ((x - cx) * (x - cx) + (y - cy) * (y - cy) > rr * rr) continue;
      const i = y * W + x; a.push(nR[i]); b.push(nG[i]); c.push(nB[i]); r0.push(R[i]); g0.push(G[i]); b0.push(B[i]);
    }
    if (!a.length) return null;
    return { hex: linHex(detMedian(a), detMedian(b), detMedian(c)), raw: linHex(detMedian(r0), detMedian(g0), detMedian(b0)) };
  };
}
