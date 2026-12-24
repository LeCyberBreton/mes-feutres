/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 4 of the photo reader: erosion, so that thin printed lines disappear.
 */

/**
 * Erodes a mask with a square element of half-size re (two passes: rows, then columns): only filled
 * shapes wider than 2 × re survive.
 * @param {Uint8Array} src - the mask
 * @param {Scan} d - the scan (W, H, N, and re, the half-size)
 * @returns {Uint8Array} the eroded mask
 */
function detErode(src, d) {
  const { W, H, N, re } = d, t = new Uint8Array(N), o = new Uint8Array(N);
  for (let y = 0; y < H; y++) { let run = 0; const row = y * W; for (let x = 0; x < W; x++) { run = src[row + x] ? run + 1 : 0; if (run > 2 * re) t[row + x - re] = 1; } }
  for (let x = 0; x < W; x++) { let run = 0; for (let y = 0; y < H; y++) { run = t[y * W + x] ? run + 1 : 0; if (run > 2 * re) o[(y - re) * W + x] = 1; } }
  return o;
}
