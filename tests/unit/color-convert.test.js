/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Colour conversions: hex parsing, RGB / HSL, linear light.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('isHex accepts six hexadecimal digits only', () => {
  for (const ok of ['FF8000', 'ff8000', '000000']) assert.equal(A.isHex(ok), true, ok);
  for (const bad of ['FF800', 'FF80000', 'GG0000', '#FF8000', '', null, undefined]) assert.equal(A.isHex(bad), false, String(bad));
});

test('hex2rgb reads the three channels', () => {
  assert.deepEqual(A.hex2rgb('FF8000'), [255, 128, 0]);
  assert.deepEqual(A.hex2rgb('0a0B0c'), [10, 11, 12]);
});

test('parseHexInput cleans what a person types', () => {
  assert.equal(A.parseHexInput('#ff8000'), 'FF8000');
  assert.equal(A.parseHexInput('  f80 '), 'FF8800');
  assert.equal(A.parseHexInput('nonsense'), '');
  assert.equal(A.parseHexInput(undefined), '');
});

test('hex -> hsl -> hex gives the colour back (within one step of rounding)', () => {
  for (const hex of ['FF0000', '00FF00', '0000FF', '808080', 'D4857A', '19E3FF', '000000', 'FFFFFF']) {
    const [h, s, l] = A.hexHsl(hex), back = A.hex2rgb(A.hsl2hex(h, s, l)), want = A.hex2rgb(hex);
    back.forEach((v, i) => assert.ok(Math.abs(v - want[i]) <= 1, hex + ' channel ' + i));
  }
  assert.deepEqual(A.hexHsl('FF8000').map(Math.round), [30, 100, 50]);
});

test('a grey keeps the previous hue, so sliders do not jump', () => {
  assert.equal(A.hexHsl('808080', [200, 50, 50])[0], 200);
  assert.equal(A.hexHsl('808080')[0], 0);
});

test('linear light round trip: byteHex / linHex / lin2srgb', () => {
  assert.equal(A.byteHex(0), '00');
  assert.equal(A.byteHex(255), 'FF');
  assert.equal(A.byteHex(171), 'AB');
  assert.equal(A.linHex(1, 1, 1), 'FFFFFF');
  assert.equal(A.linHex(0, 0, 0), '000000');
  for (let v = 0; v < 256; v += 17) assert.equal(Math.round(255 * A.lin2srgb(A.SRGB_LIN[v])), v);
});
