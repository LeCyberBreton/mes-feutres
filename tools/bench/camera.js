/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: what the camera does to the light: blur, sensor noise, the colour compression of a JPEG and a lower resolution.
 */
'use strict';
const { linToSrgb, rng } = require('../../tests/unit/synth');

/**
 * Box blur of one plane (running sums, edges repeated), horizontal then vertical.
 * @param {Float32Array} a - the plane
 * @param {number} w - width
 * @param {number} h - height
 * @param {number} r - half-size of the box, in pixels
 * @returns {Float32Array} the blurred plane
 */
function box(a, w, h, r) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length), n = 2 * r + 1;
  for (let y = 0; y < h; y++) { let s = 0; const row = y * w; for (let k = -r; k <= r; k++) s += a[row + Math.min(w - 1, Math.max(0, k))]; for (let x = 0; x < w; x++) { t[row + x] = s / n; s += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)]; } }
  for (let x = 0; x < w; x++) { let s = 0; for (let k = -r; k <= r; k++) s += t[Math.min(h - 1, Math.max(0, k)) * w + x]; for (let y = 0; y < h; y++) { o[y * w + x] = s / n; s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } }
  return o;
}

/**
 * The lens: three box blurs make a soft, round blur of about the given radius.
 * @param {Float32Array} a - the plane (linear light)
 * @param {number} w - width
 * @param {number} h - height
 * @param {number} r - blur radius in pixels (0 = sharp)
 * @returns {Float32Array}
 */
function blur(a, w, h, r) { const k = Math.round(r * 0.6); return k < 1 ? a : box(box(box(a, w, h, k), w, h, k), w, h, k); }

/**
 * Gaussian number (Box–Muller) from a generator.
 * @param {function(): number} rand - uniform generator
 * @returns {number}
 */
const gauss = rand => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());

/**
 * The 4:2:0 compression of a JPEG: the colour (not the brightness) is kept for blocks of 2 × 2 pixels only.
 * @param {Float32Array[]} c - the three planes in sRGB levels (changed)
 * @param {number} w - width
 * @param {number} h - height
 */
function chroma420(c, w, h) {
  const y = [], cb = [], cr = [];
  for (let i = 0; i < w * h; i++) { const r = c[0][i], g = c[1][i], b = c[2][i]; y[i] = 0.299 * r + 0.587 * g + 0.114 * b; cb[i] = (b - y[i]) * 0.564; cr[i] = (r - y[i]) * 0.713; }
  for (let j = 0; j + 1 < h; j += 2) for (let i = 0; i + 1 < w; i += 2) {
    const p = j * w + i, q = [p, p + 1, p + w, p + w + 1], mb = q.reduce((s, k) => s + cb[k], 0) / 4, mr = q.reduce((s, k) => s + cr[k], 0) / 4;
    q.forEach(k => { cb[k] = mb; cr[k] = mr; });
  }
  for (let i = 0; i < w * h; i++) { c[0][i] = y[i] + 1.403 * cr[i]; c[2][i] = y[i] + 1.773 * cb[i]; c[1][i] = (y[i] - 0.299 * c[0][i] - 0.114 * c[2][i]) / 0.587; }
}

/**
 * From the light that reached the sensor to the pixels of the picture.
 * @param {{R: Float32Array, G: Float32Array, B: Float32Array}} p - linear light from renderPage()
 * @param {number} w - width
 * @param {number} h - height
 * @param {{blur?: number, noise?: number, chroma?: boolean, lowres?: number, seed?: number}} cam - blur radius, noise (levels, sigma), JPEG colour compression, lower resolution (block size), seed
 * @returns {{data: Uint8ClampedArray, width: number, height: number}}
 */
function expose(p, w, h, cam) {
  const rand = rng(cam.seed || 1), c = [p.R, p.G, p.B].map(a => Float32Array.from(blur(a, w, h, cam.blur || 0), v => linToSrgb(v)));
  for (let k = 0; k < 3; k++) for (let i = 0; i < w * h; i++) c[k][i] += cam.noise ? gauss(rand) * cam.noise : 0;
  if (cam.chroma) chroma420(c, w, h);
  const n = cam.lowres || 1, data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const bx = x - (x % n), by = y - (y % n), i = (y * w + x) * 4;
    for (let k = 0; k < 3; k++) { let s = 0, m = 0; if (n > 1) { for (let yy = by; yy < Math.min(h, by + n); yy++) for (let xx = bx; xx < Math.min(w, bx + n); xx++) { s += c[k][yy * w + xx]; m++; } } data[i + k] = n > 1 ? s / m : c[k][y * w + x]; }
    data[i + 3] = 255;
  }
  return { data, width: w, height: h };
}

module.exports = { expose };
