/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Searching the collection: list filters, text search, sorting by hue, and the closest marker to a colour.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const setup = () => {
  A.set('S', A.norm({
    s: { 'gn-360:600': [2, 0, 0], 'gn-360:601': [0, 1, 0], 'gn-360:602': [0, 0, 1], 'gn-360:603': [3, 0, 0] },
    m: { 'gn-360:601': { f: 1 }, 'gn-360:602': { n: 'Le ciel d’été' } }
  }));
  A.set('M', A.buildModel());
  return A.M.smap['gn-360'];
};
const nums = ms => ms.map(m => m.num);

test('each filter keeps only the matching markers', () => {
  const set = setup();
  assert.deepEqual(nums(A.filtered(set, 'out')), ['601']);
  assert.deepEqual(nums(A.filtered(set, 'res')), ['600', '603']);
  assert.deepEqual(nums(A.filtered(set, 'buy')), ['602']);
  assert.deepEqual(nums(A.filtered(set, 'fav')), ['601']);
  assert.deepEqual(nums(A.filtered(set, 'note')), ['602']);
  assert.equal(A.filtered(set, 'all').length, 360);
});

test('"nocol" lists the markers whose colour is not known yet', () => {
  const set = setup();
  assert.equal(A.filtered(set, 'nocol').every(m => !m.color), true);
  assert.deepEqual(nums(A.filtered(A.M.smap['lg-238'], 'nocol')), ['235', '236', '237', '238']);
});

test('a number is found whole or without its leading zeros; text is found without accents or case', () => {
  const set = setup();
  assert.deepEqual(nums(A.filtered(set, 'all', '603')), ['603']);
  assert.ok(A.filtered(set, 'all', '60').length >= 10);
  assert.deepEqual(nums(A.filtered(A.M.smap['fl-164'], 'all', '5')).includes('005'), true);
  assert.deepEqual(nums(A.filtered(A.M.smap['fl-164'], 'all', '005')), ['005']);
  assert.deepEqual(nums(A.filtered(set, 'all', 'CIEL')), ['602']);
  assert.deepEqual(nums(A.filtered(set, 'all', 'ete')), ['602']);
});

test('a colour name finds the markers of that colour', () => {
  const set = setup(), res = A.filtered(set, 'all', 'rouge');
  assert.ok(res.length > 0);
  assert.ok(res.every(m => A.fold(A.colorName(m.color)).includes('rouge')));
});

test('a family filter keeps only that family; sorting by hue orders the markers', () => {
  const set = setup(), blues = A.filtered(set, 'all', '', '', 'blue');
  assert.ok(blues.length > 0 && blues.every(m => A.famOf(m.color) === 'blue'));
  const keys = A.filtered(set, 'all', '', 'hue').map(m => A.sortKey(m.color));
  for (let i = 1; i < keys.length; i++) assert.ok(A.cmpKey(keys[i - 1], keys[i]) <= 0);
});

test('nearest finds the marker with the same colour first, at distance 0', () => {
  const set = setup(), m = A.mInfo(set, '650');
  const r = A.nearest(m.color, { n: 3 });
  assert.equal(r.length, 3);
  assert.equal(r[0].d, 0);
  assert.equal(r[0].m.color, m.color);
  assert.ok(r[0].d <= r[1].d && r[1].d <= r[2].d);
});

test('nearest can skip a marker, ignore out-of-stock ones and cap the distance', () => {
  const set = setup(), m = A.mInfo(set, '650'), skip = A.nearest(m.color, { n: 1, skip: m.key })[0];
  assert.notEqual(skip.m.key, m.key);
  A.set('S', A.norm({ s: { [m.key]: [0, 1, 0] } }));
  A.set('M', A.buildModel());
  const live = A.nearest(m.color, { n: 50, stock: true });
  assert.ok(live.every(x => !x.m.o));
  assert.ok(A.nearest('123456', { max: 0.0001, n: 10 }).every(x => x.d <= 0.0001));
});

test('closeWord turns a distance into a word', () => {
  assert.deepEqual([2, 5, 8, 12, 30].map(A.closeWord), ['Quasi identique', 'Très proche', 'Proche', 'À peu près', 'Différent']);
});

test('a search that starts with a brand or a product looks for the rest in that product', () => {
  const P = setup().product;
  assert.equal(A.searchRest(P, 'GuangNa 612'), '612');
  assert.equal(A.searchRest(P, '  guangna   Marqueurs acryliques  BG 1 '), 'bg 1');
  assert.equal(A.searchRest(P, 'GuangNa '), null, 'the brand alone is a product search');
  assert.equal(A.searchRest(P, 'Languo 612'), null);
});
