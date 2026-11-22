/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file CIELAB and the CIEDE2000 distance, against the published reference pairs.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('hex2lab: white is L=100, black is L=0, a mid grey has no chroma', () => {
  const w = A.hex2lab('FFFFFF'), k = A.hex2lab('000000'), g = A.hex2lab('808080');
  assert.ok(Math.abs(w[0] - 100) < 0.05 && Math.abs(w[1]) < 0.05 && Math.abs(w[2]) < 0.05);
  assert.ok(Math.abs(k[0]) < 0.001);
  assert.ok(Math.abs(g[1]) < 0.05 && Math.abs(g[2]) < 0.05 && g[0] > 50 && g[0] < 55);
});

// CIEDE2000 reference data (Sharma, Wu and Dalal, 2005), rows 1, 2, 7, 9, 13, 16-20, 22-31
const SHARMA = [
  [[50, 2.6772, -79.7751], [50, 0, -82.7485], 2.0425], [[50, 3.1571, -77.2803], [50, 0, -82.7485], 2.8615],
  [[50, 0, 0], [50, -1, 2], 2.3669], [[50, 2.49, -0.001], [50, -2.49, 0.0009], 7.1792], [[50, -0.001, 2.49], [50, 0.0009, -2.49], 4.8045],
  [[50, 2.5, 0], [50, 0, -2.5], 4.3065], [[50, 2.5, 0], [73, 25, -18], 27.1492], [[50, 2.5, 0], [61, -5, 29], 22.8977],
  [[50, 2.5, 0], [56, -27, -3], 31.903], [[50, 2.5, 0], [58, 24, 15], 19.4535],
  [[60.2574, -34.0099, 36.2677], [60.4626, -34.1751, 39.4387], 1.2644], [[63.0109, -31.0961, -5.8663], [62.8187, -29.7946, -4.0864], 1.263],
  [[61.2901, 3.7196, -5.3901], [61.4292, 2.248, -4.962], 1.8731], [[35.0831, -44.1164, 3.7933], [35.0232, -40.0716, 1.5901], 1.8645],
  [[22.7233, 20.0904, -46.694], [23.0331, 14.973, -42.5619], 2.0373], [[36.4612, 47.858, 18.3852], [36.2715, 50.5065, 21.2231], 1.4146],
  [[90.8027, -2.0831, 1.441], [91.1528, -1.6435, 0.0447], 1.4441], [[90.9257, -0.5406, -0.9208], [88.6381, -0.8985, -0.7239], 1.5381],
  [[6.7747, -0.2908, -2.4247], [5.8714, -0.0985, -2.2286], 0.6377], [[2.0776, 0.0795, -1.135], [0.9033, -0.0636, -0.5514], 0.9082]
];

test('dE00 matches the published CIEDE2000 reference pairs (4 decimals)', () => {
  for (const [p, q, want] of SHARMA) {
    assert.ok(Math.abs(A.dE00(p, q) - want) < 1e-4, `${p} vs ${q}: ${A.dE00(p, q)} should be ${want}`);
    assert.ok(Math.abs(A.dE00(q, p) - want) < 1e-4, 'symmetric');
  }
});

test('dE00 of a colour with itself is 0', () => {
  for (const hex of ['FF0000', '123456', 'FFFFFF']) assert.equal(A.dE00(A.hex2lab(hex), A.hex2lab(hex)), 0);
});
