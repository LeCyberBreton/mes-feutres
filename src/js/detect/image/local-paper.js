/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The paper colour around each cell of the grid (lighting that changes across the page).
 */

/**
 * Fills grid.bgR/bgG/bgB: for each cell, the mean colour of the paper-like pixels in a window that doubles
 * (up to 4 times) until it holds at least 60 of them; the global paper colour when none is found.
 * @param {Scan} d - the scan
 * @param {Grid} g - the grid
 * @param {Uint8Array} mask - paper-like pixels
 */
function detLocalPaper(d, g, mask) {
  const { W, H, R, G, B } = d;
  const { cs, gw, gh, iw, rc0, p0, gR, gG, gB, gC, iR, iG, iB, iC, bgR, bgG, bgB } = g;
  gR.fill(0); gG.fill(0); gB.fill(0); gC.fill(0);
  for (let y = 0; y < H; y++) { const gy = Math.floor(y / cs) * gw; for (let x = 0; x < W; x++) { const i = y * W + x; if (mask[i]) { const c = gy + Math.floor(x / cs); gR[c] += R[i]; gG[c] += G[i]; gB[c] += B[i]; gC[c]++; } } }
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    const c = y * gw + x, j = (y + 1) * iw + x + 1;
    iR[j] = gR[c] + iR[j - 1] + iR[j - iw] - iR[j - iw - 1]; iG[j] = gG[c] + iG[j - 1] + iG[j - iw] - iG[j - iw - 1];
    iB[j] = gB[c] + iB[j - 1] + iB[j - iw] - iB[j - iw - 1]; iC[j] = gC[c] + iC[j - 1] + iC[j - iw] - iC[j - iw - 1];
  }
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    let rc = rc0, done = false;
    for (let t = 0; t < 4 && !done; t++, rc *= 2) {
      const x0 = Math.max(0, x - rc), x1 = Math.min(gw, x + rc + 1), y0 = Math.max(0, y - rc), y1 = Math.min(gh, y + rc + 1);
      const a = y1 * iw + x1, b = y0 * iw + x1, c = y1 * iw + x0, e = y0 * iw + x0, n = iC[a] - iC[b] - iC[c] + iC[e];
      if (n >= 60) { const q = y * gw + x; bgR[q] = (iR[a] - iR[b] - iR[c] + iR[e]) / n; bgG[q] = (iG[a] - iG[b] - iG[c] + iG[e]) / n; bgB[q] = (iB[a] - iB[b] - iB[c] + iB[e]) / n; done = true; }
    }
    if (!done) { const q = y * gw + x; bgR[q] = p0[0]; bgG[q] = p0[1]; bgB[q] = p0[2]; }
  }
}
