/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The photo with the lighting taken out: every pixel divided by the local paper colour.
 */

/**
 * Divides every pixel by the paper colour around it (bilinear interpolation between grid cells); this is
 * the automatic white balance: paper becomes white whatever the lamp or the shadows.
 * @param {Scan} d - the scan
 * @param {Grid} g - the grid, with bgR/bgG/bgB filled by detLocalPaper()
 * @param {{R: Float32Array, G: Float32Array, B: Float32Array}} n - output planes (overwritten)
 */
function detNormalise(d, g, n) {
  const { W, H, R, G, B } = d, { cs, gw, gh, bgR, bgG, bgB } = g;
  for (let y = 0; y < H; y++) {
    const fy = (y + 0.5) / cs - 0.5, y0 = Math.max(0, Math.min(gh - 1, Math.floor(fy))), y1 = Math.min(gh - 1, y0 + 1), ty = Math.max(0, Math.min(1, fy - y0));
    for (let x = 0; x < W; x++) {
      const fx = (x + 0.5) / cs - 0.5, x0 = Math.max(0, Math.min(gw - 1, Math.floor(fx))), x1 = Math.min(gw - 1, x0 + 1), tx = Math.max(0, Math.min(1, fx - x0));
      const a = y0 * gw + x0, b = y0 * gw + x1, c = y1 * gw + x0, e = y1 * gw + x1;
      const w00 = (1 - tx) * (1 - ty), w10 = tx * (1 - ty), w01 = (1 - tx) * ty, w11 = tx * ty, i = y * W + x;
      n.R[i] = R[i] / Math.max(1e-4, bgR[a] * w00 + bgR[b] * w10 + bgR[c] * w01 + bgR[e] * w11);
      n.G[i] = G[i] / Math.max(1e-4, bgG[a] * w00 + bgG[b] * w10 + bgG[c] * w01 + bgG[e] * w11);
      n.B[i] = B[i] / Math.max(1e-4, bgB[a] * w00 + bgB[b] * w10 + bgB[c] * w01 + bgB[e] * w11);
    }
  }
}
