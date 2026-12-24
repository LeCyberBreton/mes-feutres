/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Telling a screenshot or a PDF page from a photograph (flat background) and finding the background colour.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const S = require('./synth');
const A = load();
const HEXES = ['E8352B', 'F28C28', 'F4D03F', '8BC34A', '2E9E4F', '1ABC9C', '3F7FD9', '2C3E9E'];
const sw = () => S.grid(HEXES, 4, { x0: 60, y0: 60, dx: 80, dy: 90, r: 24 });
const digital = bg => S.digital({ w: 360, h: 200, bg, sw: sw() });
const photo = () => S.photo({ w: 360, h: 200, paper: [246, 244, 238], sw: sw(), cast: [1, 0.95, 0.85], shade: 0.4, noise: 3, seed: 7 });

test('a digital page has most of its pixels in one exact colour, a photograph almost none', () => {
  assert.equal(A.detFlatness(S.flat(100, 100, [10, 20, 30])), 1);
  assert.ok(A.detFlatness(digital([255, 255, 255])) > 0.7);
  assert.ok(A.detFlatness(photo()) < 0.05);
});

test('the bar for « digital » is high: half of the picture in one colour', () => {
  assert.equal(A.detLooksDigital(0.49), false);
  assert.equal(A.detLooksDigital(0.5), true);
  assert.equal(A.detLooksDigital(A.detFlatness(digital([20, 20, 24]))), true);
  assert.equal(A.detLooksDigital(A.detFlatness(photo())), false);
});

test('the background is the most common colour, whatever its shade', () => {
  for (const bg of [[255, 255, 255], [246, 242, 230], [20, 20, 24], [128, 128, 128]]) {
    const b = A.detBackground(A.detDownsample(digital(bg), {}));
    assert.equal(A.linHex(b[0], b[1], b[2]), bg.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase());
  }
});

test('a photograph has no background colour of its own (no colour covers 8 % of it)', () => {
  const noisy = S.photo({ w: 360, h: 200, paper: [246, 244, 238], sw: sw(), cast: [1, 0.9, 0.8], shade: 0.8, noise: 12, seed: 3 });
  assert.equal(A.detBackground(A.detDownsample(noisy, {})), null);
});
