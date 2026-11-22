/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The exact reader: screenshots and PDF pages give back the colours they contain, whatever the background.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const S = require('./synth');
const A = load();
const HEXES = ['E8352B', 'F28C28', 'F4D03F', '8BC34A', '2E9E4F', '1ABC9C', '3F7FD9', '2C3E9E', '7E57C2', 'C2459F', '8D5B3A', '6E6E6E'];
const page = (bg, o) => S.digital({ w: 520, h: 240, bg, sw: S.grid(HEXES, 6, { x0: 60, y0: 60, dx: 80, dy: 90, r: 24 }).map(s => Object.assign(s, o)) });
const hexOf = rgb => rgb.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();

test('every colour comes back exactly, in reading order, on a white, cream, dark or grey page', () => {
  for (const bg of [[255, 255, 255], [246, 242, 230], [20, 20, 24], [128, 128, 128]]) {
    for (const square of [false, true]) {
      const r = A.detectPalette(page(bg, { square }), { exact: true });
      assert.deepEqual(r.swatches.map(s => s.hex), HEXES, `${bg} ${square ? 'square' : 'round'}`);
      assert.deepEqual(r.swatches.map(s => s.raw), HEXES);
      assert.equal(r.exact, true);
      assert.equal(r.paper, hexOf(bg));
    }
  }
});

test('a number cut out of a swatch (in the colour of the page) does not hide the swatch nor change its colour', () => {
  const r = A.detectPalette(page([255, 255, 255], { hole: true }), { exact: true });
  assert.deepEqual(r.swatches.map(s => s.hex), HEXES);
});

test('a tap gives the colour under it, and the colour of the page when it lands on the background', () => {
  const r = A.detectPalette(page([246, 242, 230]), { exact: true });
  assert.deepEqual([r.sample(60 / 520, 60 / 240).hex, r.sample(60 / 520, 60 / 240).raw], [HEXES[0], HEXES[0]]);
  assert.equal(r.sample(0.02, 0.97).raw, 'F6F2E6');
});

test('the same page read as a photograph still finds every swatch, and does not claim to be exact', () => {
  const r = A.detectPalette(page([255, 255, 255]));
  assert.equal(r.swatches.length, 12);
  assert.equal(r.exact, false);
  r.swatches.forEach((s, i) => assert.ok(A.dE00(A.hex2lab(s.hex), A.hex2lab(HEXES[i])) < 4, `${s.hex} vs ${HEXES[i]}`));
});

test('a flat page has nothing to read, in exact mode too', () => {
  const r = A.detectPalette(S.flat(300, 200, [246, 244, 238]), { exact: true });
  assert.deepEqual([r.swatches.length, r.paper, r.exact], [0, 'F6F4EE', true]);
});
