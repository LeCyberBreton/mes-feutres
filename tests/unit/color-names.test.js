/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Colour vocabulary and display helpers: contrast, lightness shift, names and families.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('textOn returns white on dark colours and dark ink on light colours', () => {
  assert.equal(A.textOn('000000'), '#FFFFFF');
  assert.equal(A.textOn('0000FF'), '#FFFFFF');
  assert.equal(A.textOn('FFFFFF'), '#2A2522');
  assert.equal(A.textOn('FFFF00'), '#2A2522');
  assert.ok(A.lum('FFFFFF') > A.lum('808080') && A.lum('808080') > A.lum('000000'));
});

test('shiftL lightens or darkens and stays inside 3..97 %', () => {
  assert.ok(A.lum(A.shiftL('808080', 20)) > A.lum('808080'));
  assert.ok(A.lum(A.shiftL('808080', -20)) < A.lum('808080'));
  assert.equal(A.hexHsl(A.shiftL('FFFFFF', 50))[2] <= 97.5, true);
});

test('colorName gives the plain-language name, in French', () => {
  const names = { FF0000: 'Rouge', '00FF00': 'Vert', '0000FF': 'Bleu', FFFFFF: 'Blanc', '000000': 'Noir', 808080: 'Gris', FFFF00: 'Jaune', FFA500: 'Orange' };
  for (const [hex, name] of Object.entries(names)) assert.equal(A.colorName(hex), name, hex);
});

test('every colour belongs to one of the known families, and the sort key orders hues', () => {
  const ids = Object.keys(A.FAM);
  for (let r = 0; r < 256; r += 51) for (let g = 0; g < 256; g += 51) for (let b = 0; b < 256; b += 51) {
    const hex = A.byteHex(r) + A.byteHex(g) + A.byteHex(b);
    assert.ok(ids.includes(A.famOf(hex)), hex + ' -> ' + A.famOf(hex));
  }
  assert.equal(A.famOf('FF0000'), 'red');
  assert.equal(A.famOf('0000FF'), 'blue');
  assert.equal(A.famOf('FFFFFF'), 'white');
  assert.equal(A.famOf('000000'), 'black');
  assert.ok(A.cmpKey([1, 2, 3], [1, 2, 4]) < 0 && A.cmpKey([2, 0, 0], [1, 9, 9]) > 0 && A.cmpKey([1, 2, 3], [1, 2, 3]) === 0);
});

test('colorName speaks English when the browser does', () => {
  const E = load({ language: 'en-US' });
  assert.equal(E.LANG, 'en');
  assert.equal(E.colorName('FF0000'), 'Red');
  assert.equal(E.colorName('FFFFFF'), 'White');
  assert.equal(E.famLabel('red'), 'Red');
});
