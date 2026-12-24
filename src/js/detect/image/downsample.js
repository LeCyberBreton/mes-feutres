/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 1 of the photo reader: a small working copy of the photo, in linear light.
 */

/**
 * Averages blocks of k × k pixels so that the longest side is about opt.max (900) pixels, and converts
 * them to linear light. A photo that becomes smaller than 24 pixels comes back flagged "tiny" with no pixels.
 * @param {{data: Uint8ClampedArray, width: number, height: number}} img - RGBA pixels
 * @param {{max?: number}} opt - [max] working size
 * @returns {Scan} the scan: sizes (W, H, N), block size k, scale s and the planes R, G, B
 */
function detDownsample(img, opt) {
  const data = img.data, w0 = img.width, h0 = img.height;
  const k = Math.max(1, Math.ceil(Math.max(w0, h0) / (opt.max || 900)));
  const W = Math.floor(w0 / k), H = Math.floor(h0 / k), N = W * H, k2 = k * k, s = W / 900;
  const d = { W, H, N, k, s, tiny: W < 24 || H < 24 };
  if (d.tiny) return d;
  const R = new Float32Array(N), G = new Float32Array(N), B = new Float32Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let r = 0, g = 0, b = 0;
    for (let yy = 0; yy < k; yy++) { let o = ((y * k + yy) * w0 + x * k) * 4; for (let xx = 0; xx < k; xx++, o += 4) { r += SRGB_LIN[data[o]]; g += SRGB_LIN[data[o + 1]]; b += SRGB_LIN[data[o + 2]]; } }
    const i = y * W + x; R[i] = r / k2; G[i] = g / k2; B[i] = b / k2;
  }
  d.R = R; d.G = G; d.B = B;
  return d;
}
