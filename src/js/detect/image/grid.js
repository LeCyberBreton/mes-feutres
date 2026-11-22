/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The coarse grid on which the local paper colour is estimated.
 */

/**
 * Allocates the grid: cells of cs pixels, running sums (integral images) and the paper estimate per cell.
 * @param {Scan} d - the scan
 * @param {number[]} p0 - global paper colour (fallback for cells with too little paper around)
 * @returns {Grid}
 */
function detGrid(d, p0) {
  const { W, H } = d;
  const cs = Math.max(4, Math.round(W / 110)), gw = Math.ceil(W / cs), gh = Math.ceil(H / cs), gn = gw * gh;
  const iw = gw + 1, ih = gh + 1;
  return {
    cs, gw, gh, gn, iw, ih, p0, rc0: Math.max(3, Math.round(0.11 * W / cs)),
    gR: new Float32Array(gn), gG: new Float32Array(gn), gB: new Float32Array(gn), gC: new Float32Array(gn),
    iR: new Float64Array(iw * ih), iG: new Float64Array(iw * ih), iB: new Float64Array(iw * ih), iC: new Float64Array(iw * ih),
    bgR: new Float32Array(gn), bgG: new Float32Array(gn), bgB: new Float32Array(gn)
  };
}
