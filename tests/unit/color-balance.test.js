/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file White balance with a reference white (what a tap on something white does).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('the reference white itself becomes white, and a white of FFFFFF changes nothing', () => {
  assert.equal(A.whiteBalance('E7EBED', 'E7EBED'), 'FFFFFF');
  assert.equal(A.whiteBalance('808080', '808080'), 'FFFFFF');
  for (const hex of ['3F7FD9', 'E8352B', '000000', '6E6E6E']) assert.equal(A.whiteBalance(hex, 'FFFFFF'), hex);
});

test('a colour seen under a warm lamp goes back to its own colour', () => {
  const lamp = 'F0E0C0', lin = A.SRGB_LIN, w = A.hex2rgb(lamp);
  for (const truth of ['3F7FD9', 'E8352B', '2E9E4F', '8D5B3A']) {
    const t = A.hex2rgb(truth), seen = A.linHex(lin[t[0]] * lin[w[0]], lin[t[1]] * lin[w[1]], lin[t[2]] * lin[w[2]]);
    assert.notEqual(seen, truth);
    assert.equal(A.whiteBalance(seen, lamp), truth);
  }
});

test('a colour brighter than the white is limited to white, and a black « white » does not divide by zero', () => {
  assert.equal(A.whiteBalance('FFFFFF', '808080'), 'FFFFFF');
  assert.match(A.whiteBalance('808080', '000000'), /^[0-9A-F]{6}$/);
});

test('with a grey white, greys stay grey', () => {
  const g = A.hex2rgb(A.whiteBalance('404040', '909090'));
  assert.equal(g[0] === g[1] && g[1] === g[2], true);
});
