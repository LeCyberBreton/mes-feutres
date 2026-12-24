/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Deterministic synthetic pictures and a synthetic marker collection for the tests.
 * The collection is generated from hue / lightness steps: it is NOT any brand's data.
 */
'use strict';

/**
 * Small seeded random generator (mulberry32).
 * @param {number} seed integer seed
 * @returns {function(): number} generator of numbers in [0, 1)
 */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Landscape-like picture: sky gradient, sun, two hills, a house, mild noise.
 * @param {number} w width
 * @param {number} h height
 * @param {number} [seed] noise seed
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function scene(w, h, seed) {
  const rnd = rng(seed || 7), rgb = new Uint8ClampedArray(w * h * 3);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let c = [90 + 90 * (y / h), 150 + 70 * (y / h), 230];
      if (Math.hypot(x - w * 0.75, y - h * 0.2) < w * 0.09) c = [250, 220, 90];
      if (y > h * (0.62 + 0.06 * Math.sin(x / (w * 0.13)))) c = [60, 140 + 40 * (x / w), 70];
      if (y > h * (0.78 + 0.04 * Math.cos(x / (w * 0.09)))) c = [110, 90, 50];
      if (x > w * 0.2 && x < w * 0.4 && y > h * 0.5 && y < h * 0.7) c = [190, 60, 50];
      const n = (rnd() - 0.5) * 14, p = (y * w + x) * 3;
      rgb[p] = c[0] + n;
      rgb[p + 1] = c[1] + n;
      rgb[p + 2] = c[2] + n;
    }
  }
  return { w, h, rgb };
}

/**
 * Synthetic collection: 12 hues x 6 lightness steps + 8 greys + 4 skin tones, with codes T01...
 * @returns {Array<{id: number, name: string, hex: string}>} markers
 */
function collection() {
  const out = [], hex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const hsl = (h, s, l) => {
    const a = s * Math.min(l, 1 - l), f = (n) => {
      const k = (n + h / 30) % 12;
      return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
    };
    return hex(f(0), f(8), f(4));
  };
  for (let hu = 0; hu < 12; hu++) {
    for (let li = 0; li < 6; li++) out.push(hsl(hu * 30, 0.75, 0.18 + li * 0.13));
  }
  for (let g = 0; g < 8; g++) out.push(hex(20 + g * 32, 20 + g * 32, 20 + g * 32));
  ['#f5d5c0', '#e8b896', '#c58c62', '#8d5a3b'].forEach((s) => out.push(s));
  return out.map((h, i) => ({ id: i + 1, name: 'T' + String(i + 1).padStart(2, '0'), hex: h }));
}

module.exports = { rng, scene, collection };
