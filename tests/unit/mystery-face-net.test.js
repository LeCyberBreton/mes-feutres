/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The small pieces under the « Visages » mode: operations of the networks, squares looked at, one
 * face per place, joined squares, the queue of the zones.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./mystery/load');
const m = load();
const T = (h, w, c, d) => ({ h, w, c, d: Float32Array.from(d) });

test('convolutions: a 1 x 1 kernel mixes the channels, a 3 x 3 one of ones adds the neighbours', () => {
  const t = T(2, 2, 2, [1, 2, 3, 4, 5, 6, 7, 8]), K = Float32Array.from([1, 0, 0, 1, 1, 1, 2, -1, 0, 3]);
  const o = m.mysNetConv(t, K, Float32Array.from([0, 0, 1, 0, 0]), [1, 1, 1, 0], [1, 2, 2, 5]);
  assert.deepEqual(Array.from(o.d.slice(0, 5)), [1, 2, 4, 0, 6]);
  const one = T(3, 3, 1, Array(9).fill(1)), k = new Float32Array(9).fill(1), b = new Float32Array(1);
  assert.deepEqual(Array.from(m.mysNetConv(one, k, b, [3, 3, 1, 0], [1, 3, 3, 1]).d), [4, 6, 4, 6, 9, 6, 4, 6, 4]);
  assert.deepEqual(Array.from(m.mysNetDepth(one, k, b, [3, 3, 1, 0], [1, 3, 3, 1]).d), [4, 6, 4, 6, 9, 6, 4, 6, 4]);
});

test('pooling, enlarging and channel by channel products', () => {
  const t = T(2, 2, 1, [1, 2, 3, 6]);
  assert.deepEqual(Array.from(m.mysNetPool(t, true).d), [6]);
  assert.deepEqual(Array.from(m.mysNetPool(t, false).d), [3]);
  const up = m.mysNetUp(t);
  assert.equal(up.h, 4); assert.equal(up.d[0], 1); assert.equal(up.d[15], 6); assert.equal(up.d[1], 1.25);
  assert.deepEqual(Array.from(m.mysNetTwo(T(1, 2, 2, [1, 2, 3, 4]), T(1, 1, 2, [2, 10]), true).d), [2, 20, 6, 40]);
});

test('the squares cover the whole photo, in portrait and in landscape', () => {
  for (const [w, h] of [[300, 400], [800, 300], [500, 500]]) {
    const seen = new Uint8Array(w * h);
    for (const [x, y, s] of m.mysFaceSquares(w, h).slice(1)) {
      for (let j = Math.max(0, Math.ceil(y)); j < Math.min(h, y + s); j++) seen.fill(1, j * w + Math.max(0, Math.ceil(x)), j * w + Math.min(w, Math.ceil(x + s)));
    }
    assert.ok(seen.every(Boolean), w + ' x ' + h);
  }
});

test('one face per place: the best score wins, a face further away stays', () => {
  const f = (s, x) => ({ s, x, y: 50, r: 10, p: [] });
  assert.deepEqual(m.mysFaceKeep([f(0.8, 52), f(0.9, 50), f(0.85, 90)]).map((q) => q.x), [50, 90]);
});

test('overlapping squares are joined, also in a chain', () => {
  assert.deepEqual(m.mysFaceJoin([[0, 0, 10, 10], [20, 0, 30, 10], [50, 50, 60, 60], [8, 0, 22, 10]]), [[50, 50, 60, 60], [0, 0, 30, 10]]);
});

test('the queue gives its entries from the smallest to the largest', () => {
  const h = [], v = [5, 1, 4, 1.5, 9, 0, 7, 3];
  v.forEach((x) => m.mysHeapPut(h, [x]));
  assert.deepEqual(v.map(() => m.mysHeapTake(h)[0]), v.slice().sort((a, b) => a - b));
  assert.equal(h.length, 0);
});
