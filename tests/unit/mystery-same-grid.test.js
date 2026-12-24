/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file 2.39: the bilateral pass with its weight table and the distance transform by blocks of
 * columns give exactly the values of their plain versions (tests/unit/mystery/plain-grid.js).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { rng } = require('./mystery/scene');
const plain = require('./mystery/plain-grid');
const m = load();

/**
 * A noisy RGB grid with hard edges.
 * @param {number} w width
 * @param {number} h height
 * @param {number} seed random seed
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function grid(w, h, seed) {
  const r = rng(seed), rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0; i < rgb.length; i++) rgb[i] = (((i / 3) | 0) % w < w / 3 ? 40 : 200) + (r() - 0.5) * 120;
  return { w, h, rgb };
}

test('the bilateral pass gives the plain one, bit for bit, at every spacing and size', () => {
  for (const [w, h, k, s] of [[1, 1, 1, 30], [6, 9, 1, 30], [40, 33, 2, 30], [71, 50, 4, 18], [23, 80, 8, 45]]) {
    const g = grid(w, h, w * h), a = plain.plainSmooth1(g, s, k).rgb, b = m.mysSmooth1(g, s, k).rgb;
    assert.deepStrictEqual(Buffer.from(b), Buffer.from(a), `${w}×${h}, k ${k}`);
  }
});

test('the distance transform by blocks gives the plain one, bit for bit', () => {
  for (const [w, h, p] of [[1, 1, 1], [15, 4, 0.2], [16, 17, 0.05], [33, 70, 0.01], [100, 37, 0.002]]) {
    const r = rng(w + 7 * h), f = new Float32Array(w * h).map(() => (r() < p ? 0 : 1e20));
    f[0] = 0;
    const a = plain.plainEdt2(m.mysEdt1, f.slice(), w, h), b = m.mysEdt2(f.slice(), w, h);
    assert.deepStrictEqual(Buffer.from(b.buffer), Buffer.from(a.buffer), `${w}×${h}`);
  }
});
