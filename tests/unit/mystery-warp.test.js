/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Straightening a photo: homography, warp, automatic corners.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const m = load();

/**
 * Where the homography h sends (u, v).
 * @param {number[]} h matrix
 * @param {number} u x in the rectangle
 * @param {number} v y in the rectangle
 * @returns {number[]} [x, y]
 */
function apply(h, u, v) {
  const z = h[6] * u + h[7] * v + h[8];
  return [(h[0] * u + h[1] * v + h[2]) / z, (h[3] * u + h[4] * v + h[5]) / z];
}

/**
 * A 200 x 240 photo: grey wall, a quadrilateral picture whose left half is red, right half blue.
 * @param {number[]} q corners of the picture
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function photo(q) {
  const w = 200, h = 240, rgb = new Uint8ClampedArray(w * h * 3).fill(190);
  const f = m.mysHomog(q, 1, 1), n = 600;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {                       // dense forward sampling covers every pixel
      const u = (i + 0.5) / n, p = apply(f, u, (j + 0.5) / n);
      rgb.set(u < 0.5 ? [220, 30, 30] : [30, 60, 220], (Math.floor(p[1]) * w + Math.floor(p[0])) * 3);
    }
  }
  return { w, h, rgb };
}
const Q = [30, 20, 170, 35, 160, 220, 40, 200];

test('homography: the rectangle corners go to the four given corners', () => {
  const h = m.mysHomog(Q, 300, 400);
  [[0, 0], [300, 0], [300, 400], [0, 400]].forEach(([u, v], i) => {
    const p = apply(h, u, v);
    assert.ok(Math.abs(p[0] - Q[2 * i]) < 1e-6 && Math.abs(p[1] - Q[2 * i + 1]) < 1e-6);
  });
  assert.throws(() => m.mysHomog([0, 0, 1, 1, 2, 2, 3, 3], 10, 10));
});
test('size: longest opposite sides, capped', () => {
  const s = m.mysWarpSize([0, 0, 100, 0, 100, 50, 0, 50], 1000);
  assert.deepStrictEqual(s, { w: 100, h: 50 });
  assert.deepStrictEqual(m.mysWarpSize([0, 0, 1000, 0, 1000, 500, 0, 500], 200), { w: 200, h: 100 });
});
test('warp: the corners of the whole photo give the photo back', () => {
  const g = photo(Q), r = m.mysWarp(g, [0, 0, 200, 0, 200, 240, 0, 240], 200, 240);
  let d = 0;
  for (let i = 0; i < g.rgb.length; i++) d = Math.max(d, Math.abs(g.rgb[i] - r.rgb[i]));
  assert.ok(d <= 1);
});
test('auto corners on a plain wall, then the warp gives a straight red | blue picture', () => {
  const g = photo(Q), q = m.mysAutoQuad(g);
  assert.ok(q, 'found');
  for (let i = 0; i < 8; i++) assert.ok(Math.abs(q[i] - Q[i]) <= 4, 'corner ' + i);
  const r = m.mysWarp(g, q, 100, 120), at = (x, y) => r.rgb.subarray((y * 100 + x) * 3, (y * 100 + x) * 3 + 3);
  for (const y of [10, 60, 110]) {
    assert.ok(at(20, y)[0] > 180 && at(20, y)[2] < 80, 'left red');
    assert.ok(at(80, y)[2] > 180 && at(80, y)[0] < 80, 'right blue');
  }
});
test('auto corners: none when the picture fills the photo', () => {
  const g = { w: 50, h: 50, rgb: new Uint8ClampedArray(50 * 50 * 3).map((_, i) => (i * 37) % 255) };
  assert.strictEqual(m.mysAutoQuad(g), null);
});
test('auto corners: none when the blob runs along three edges (a shelf, not a picture)', () => {
  const w = 60, h = 40, rgb = new Uint8ClampedArray(w * h * 3).fill(200);
  for (let i = 0; i < w * h; i++) if (Math.floor(i / w) > 24) rgb.set([120, 70, 30], i * 3);
  assert.strictEqual(m.mysAutoQuad({ w, h, rgb }), null);
});
