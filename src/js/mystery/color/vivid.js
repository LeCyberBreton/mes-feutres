/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Undo a dull photo: white balance and levels from the brightest and darkest 1 %, then a
 * saturation boost, so the palette sees the colours of the picture rather than of the lamp.
 */

/**
 * Mean colour of the pixels whose luminance is in the top (or bottom) 1 %.
 * @param {Uint8ClampedArray} rgb pixels
 * @param {Float32Array} y luminance per pixel
 * @param {boolean} top true for the brightest pixels
 * @returns {number[]} [r, g, b]
 */
function mysEnd(rgb, y, top) {
  const hist = new Uint32Array(256);
  for (let i = 0; i < y.length; i++) hist[Math.min(255, Math.round(y[i]))]++;
  let acc = 0, v = top ? 255 : 0;
  const need = Math.max(1, y.length * 0.01);
  while (acc < need && v >= 0 && v <= 255) acc += hist[top ? v-- : v++];
  const s = [0, 0, 0];
  let n = 0;
  for (let i = 0; i < y.length; i++) {
    if (top ? y[i] <= v : y[i] >= v) continue;
    s[0] += rgb[3 * i];
    s[1] += rgb[3 * i + 1];
    s[2] += rgb[3 * i + 2];
    n++;
  }
  return s.map((t) => t / Math.max(1, n));
}

/**
 * Stretch each channel between the dark and bright ends, then push colours away from grey.
 * @param {Uint8ClampedArray} rgb pixels (3 per pixel)
 * @param {number} k saturation factor (1 = levels only, 0 = leave the photo as it is)
 * @returns {Uint8ClampedArray} new pixels
 */
function mysVivid(rgb, k) {
  const n = rgb.length / 3, y = new Float32Array(n), out = new Uint8ClampedArray(rgb.length);
  if (!k) {
    out.set(rgb);
    return out;
  }
  for (let i = 0; i < n; i++) {
    y[i] = 0.299 * rgb[3 * i] + 0.587 * rgb[3 * i + 1] + 0.114 * rgb[3 * i + 2];
  }
  const hi = mysEnd(rgb, y, true), lo = mysEnd(rgb, y, false);
  const g = hi.map((v, c) => 255 / Math.max(40, v - lo[c]));
  for (let i = 0; i < n; i++) {
    const p = 3 * i, r = (rgb[p] - lo[0]) * g[0], gg = (rgb[p + 1] - lo[1]) * g[1];
    const b = (rgb[p + 2] - lo[2]) * g[2], l = 0.299 * r + 0.587 * gg + 0.114 * b;
    out[p] = l + k * (r - l);
    out[p + 1] = l + k * (gg - l);
    out[p + 2] = l + k * (b - l);
  }
  return out;
}
