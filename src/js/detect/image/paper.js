/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 2 of the photo reader: the colour of the paper, as the camera saw it.
 */

/**
 * Median of the values of arr at the indices in sel, through a 2048-bin histogram.
 * @param {Float32Array} arr - one colour plane (linear light)
 * @param {number[]} sel - indices to look at
 * @returns {number} the median
 */
function detHistMedian(arr, sel) {
  const hs = new Uint32Array(2048); let n = 0;
  for (let j = 0; j < sel.length; j++) { const v = arr[sel[j]]; hs[Math.min(2047, Math.max(0, Math.floor(Math.sqrt(v < 0 ? 0 : v) * 2047.99)))]++; n++; }
  let c = 0; for (let b = 0; b < 2048; b++) { c += hs[b]; if (c * 2 >= n) { const v = (b + 0.5) / 2048; return v * v; } }
  return 1;
}

/**
 * The global paper colour: median colour of the brightest pixels (above the 55th percentile of the
 * luminance, one pixel in three).
 * @param {Scan} d - the scan
 * @returns {?number[]} [R, G, B] in linear light, or null when there are too few bright pixels
 */
function detPaper(d) {
  const { N, R, G, B } = d;
  const Y = new Float32Array(N), yh = new Uint32Array(1024);
  for (let i = 0; i < N; i++) { const y = 0.2126 * R[i] + 0.7152 * G[i] + 0.0722 * B[i]; Y[i] = y; yh[Math.min(1023, Math.floor(Math.sqrt(y) * 1023.99))]++; }
  let acc = 0, yb = 0; for (; yb < 1024; yb++) { acc += yh[yb]; if (acc >= N * 0.55) break; }
  const yt = Math.pow((yb + 1) / 1024, 2), bright = [];
  for (let i = 0; i < N; i += 3) if (Y[i] >= yt) bright.push(i);
  if (bright.length < 20) {                       /* a perfectly flat page (screenshot, PDF): the paper sits in that very bin, none above it */
    const lo = Math.pow(yb / 1024, 2);
    bright.length = 0;
    for (let i = 0; i < N; i += 3) if (Y[i] >= lo) bright.push(i);
  }
  if (bright.length < 20) return null;
  return [detHistMedian(R, bright), detHistMedian(G, bright), detHistMedian(B, bright)];
}

/**
 * Marks the pixels that look like paper: close to the paper colour and neutral.
 * @param {Scan} d - the scan
 * @param {number[]} p0 - paper colour from detPaper()
 * @returns {Uint8Array} 1 for paper-like pixels
 */
function detPaperMask(d, p0) {
  const { N, R, G, B } = d, mask = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const a = R[i] / p0[0], b = G[i] / p0[1], c = B[i] / p0[2], mx = Math.max(a, b, c), mn = Math.min(a, b, c), m = (a + b + c) / 3;
    mask[i] = (m > 0.45 && m < 1.7 && mx < mn * 1.15 + 0.02) ? 1 : 0;
  }
  return mask;
}
