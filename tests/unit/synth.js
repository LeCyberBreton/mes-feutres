/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Synthetic photos for the photo-reader tests: a sheet of paper with round colour swatches, lit by a coloured and uneven light.
 */
'use strict';

const srgbToLin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const linToSrgb = v => { v = Math.min(1, Math.max(0, v)); return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); };
const rgbOf = hex => [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));

/**
 * A small deterministic pseudo-random generator (the same photo on every run).
 * @param {number} seed - any integer
 * @returns {function(): number} next value in [0, 1)
 */
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/**
 * Swatches laid out in rows: [{x, y, r, hex}].
 * @param {string[]} hexes - colours, in reading order
 * @param {number} cols - swatches per row
 * @param {Object} [o] - x0, y0 (first centre), dx, dy (pitch), r (radius)
 * @returns {Object[]}
 */
function grid(hexes, cols, o) {
  const g = Object.assign({ x0: 50, y0: 70, dx: 70, dy: 90, r: 22 }, o);
  return hexes.map((hex, i) => ({ x: g.x0 + (i % cols) * g.dx, y: g.y0 + Math.floor(i / cols) * g.dy, r: g.r, hex }));
}

/**
 * Draws a photo of a sheet of paper. A swatch reflects its colour times the paper's; the light is the product of a colour cast
 * and a brightness that falls off from left to right; the camera adds a little noise.
 * @param {Object} o - w, h; paper: [r, g, b] (sRGB); sw: swatches; cast: [r, g, b] light multipliers; shade: 0..1 darkening to the right; noise: ±levels; seed
 * @returns {{data: Uint8ClampedArray, width: number, height: number}}
 */
function photo(o) {
  const { w, h, paper, sw, cast = [1, 1, 1], shade = 0, noise = 0, seed = 1 } = o, rand = rng(seed);
  const data = new Uint8ClampedArray(w * h * 4), pa = paper.map(srgbToLin), swl = sw.map(s => rgbOf(s.hex).map(srgbToLin));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let k = sw.findIndex(s => (x - s.x) * (x - s.x) + (y - s.y) * (y - s.y) <= s.r * s.r);
    const light = 1 - shade * (x / w), i = (y * w + x) * 4;
    for (let c = 0; c < 3; c++) {
      const refl = (k >= 0 ? swl[k][c] : 1) * pa[c], v = linToSrgb(refl * cast[c] * light);
      data[i + c] = noise ? Math.min(255, Math.max(0, v + Math.round((rand() - 0.5) * 2 * noise))) : v;
    }
    data[i + 3] = 255;
  }
  return { data, width: w, height: h };
}

/**
 * A completely flat image of one colour (a blank page, a black screen).
 * @param {number} w - width
 * @param {number} h - height
 * @param {number[]} rgb - sRGB colour
 * @returns {{data: Uint8ClampedArray, width: number, height: number}}
 */
function flat(w, h, rgb) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < data.length; i += 4) { data[i] = rgb[0]; data[i + 1] = rgb[1]; data[i + 2] = rgb[2]; data[i + 3] = 255; }
  return { data, width: w, height: h };
}

/**
 * A screenshot or a PDF page: one flat background and swatches with smooth edges (anti-aliased, one pixel wide), no noise and no light.
 * @param {Object} o - w, h; bg: [r, g, b] (sRGB); sw: swatches [{x, y, r, hex, square, hole}] (hole: a number in the colour of the page, cut in the swatch)
 * @returns {{data: Uint8ClampedArray, width: number, height: number}}
 */
function digital(o) {
  const { w, h, bg, sw } = o, data = new Uint8ClampedArray(w * h * 4), col = sw.map(s => rgbOf(s.hex));
  const cover = (s, x, y, r) => {
    const dx = Math.abs(x - s.x), dy = Math.abs(y - s.y), d = s.square ? Math.max(dx, dy) : Math.hypot(dx, dy);
    return Math.min(1, Math.max(0, 0.5 - (d - r)));
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    let rgb = bg;
    sw.forEach((s, k) => {
      const a = cover(s, x, y, s.r) * (s.hole ? 1 - cover(s, x, y, s.r * 0.35) : 1);
      if (a > 0) rgb = rgb.map((v, c) => Math.round(v * (1 - a) + col[k][c] * a));
    });
    data[i] = rgb[0]; data[i + 1] = rgb[1]; data[i + 2] = rgb[2]; data[i + 3] = 255;
  }
  return { data, width: w, height: h };
}

module.exports = { photo, flat, grid, digital, rgbOf, srgbToLin, linToSrgb, rng };
