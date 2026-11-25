/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Number lists of a set ("1-10, 12, A3"): ranges, padding, duplicates, errors and limits.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('a list of numbers and ranges becomes the numbers, in order, without duplicates', () => {
  assert.deepEqual(A.parseSpec('1-5, 8, 10-12').list, ['1', '2', '3', '4', '5', '8', '10', '11', '12']);
  assert.deepEqual(A.parseSpec('3 1 3 2').list, ['3', '1', '2']);
  assert.deepEqual(A.parseSpec('1;2,3').list, ['1', '2', '3']);
});

test('leading zeros are kept across a range', () => {
  assert.deepEqual(A.parseSpec('001-004').list, ['001', '002', '003', '004']);
  assert.deepEqual(A.parseSpec('08-11').list, ['08', '09', '10', '11']);
});

test('names with letters are accepted as they are', () => {
  assert.deepEqual(A.parseSpec('BG902, SG-01, A3').list, ['BG902', 'SG-01', 'A3']);
});

test('an empty or missing text gives an empty list', () => {
  for (const v of ['', '   ', null, undefined]) assert.deepEqual(A.parseSpec(v), { list: [], errors: [] });
});

test('bad ranges and symbols are reported, the rest is still read', () => {
  const r = A.parseSpec('5-1, 2, ##, 1-9999');
  assert.deepEqual(r.list, ['2']);
  assert.deepEqual(r.errors, ['5-1', '##', '1-9999']);
});

test('a huge list is cut with an ellipsis instead of freezing the page', () => {
  const r = A.parseSpec('1-3000, 3001-6000');
  assert.equal(r.list.length > 5000 && r.list.length <= 6001, true);
  assert.ok(r.errors.includes('…'));
});

test('spaces around the dash of a range are allowed', () => {
  assert.deepEqual(A.parseSpec('1 - 3, 5 –7').list, ['1', '2', '3', '5', '6', '7']);
  assert.deepEqual(A.parseSpec('1 - 3').errors, []);
});

test('letters typed apart from their number join it, instead of becoming markers of their own', () => {
  assert.deepEqual(A.parseSpec('BG 101, BG 102').list, ['BG101', 'BG102']);
  assert.deepEqual(A.parseSpec('BG 101 BG 102').list, ['BG101', 'BG102']);
  assert.deepEqual(A.parseSpec('BG, 101').list, ['BG', '101'], 'a comma keeps them apart');
});

test('a range with the same letters on both ends gives every number in between', () => {
  assert.deepEqual(A.parseSpec('BG101-BG104').list, ['BG101', 'BG102', 'BG103', 'BG104']);
  assert.deepEqual(A.parseSpec('BG 08 - BG 10').list, ['BG08', 'BG09', 'BG10']);
  assert.deepEqual(A.parseSpec('BG110-BG101').errors, ['BG110-BG101']);
  assert.deepEqual(A.parseSpec('SG-01, BG-201-2, A1-B3').list, ['SG-01', 'BG-201-2', 'A1-B3'], 'other names stay as they are');
});
