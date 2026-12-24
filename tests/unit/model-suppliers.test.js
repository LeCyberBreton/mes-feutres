/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The suppliers (not brands): the list, a price and a link per marker, the price of a whole set, the cheapest and the old prices of the shopping list.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); };
const marker = key => A.markerByKey(key);
const KEY = 'gn-360:600';

test('the suppliers are the person\'s own list, by name, without the deleted ones and the nameless ones', () => {
  build({ u: { b: { n: 'Marché en ligne', w: 'https://marche.example' }, a: { n: 'boutique Créa' }, c: { n: 'Papeterie', z: 1 }, d: { n: '  ' }, e: { w: 'https://x.example' } } });
  assert.deepEqual(A.supList().map(s => s.id), ['a', 'b']);
  assert.equal(A.supList()[1].w, 'https://marche.example');
});

test('a link is kept only when it is an http or https address; a price only when it is a positive number', () => {
  assert.deepEqual(['https://a.example/x', ' http://b.example ', 'javascript:alert(1)', 'ftp://c', 'a.example', '', null].map(A.supLink), ['https://a.example/x', 'http://b.example', '', '', '', '', '']);
  assert.deepEqual([[1.9, ''], ['1,45', 'https://a.example'], ['abc', ''], [-2, ''], [0, 'javascript:x'], [123456, '']].map(r => A.supRec(r)), [{ pr: 1.9, ln: '' }, { pr: 1.45, ln: 'https://a.example' }, { pr: 0, ln: '' }, { pr: 0, ln: '' }, { pr: 0, ln: '' }, { pr: 0, ln: '' }]);
  assert.deepEqual(A.supRec(undefined), { pr: 0, ln: '' });
});

test('a marker has its own price and link at a supplier, else the price of its set', () => {
  build({ u: { a: { n: 'Boutique' }, b: { n: 'Marché' } }, k: { f: { [KEY]: { a: [1.9, 'https://a.example/600'] } }, h: { 'gn-360': { a: [1.5, 'https://a.example'], b: [1.4, ''] } } } });
  const m = marker(KEY);
  assert.deepEqual(A.supQuote(m, 'a'), { pr: 1.9, ln: 'https://a.example/600', own: true, no: false });
  assert.deepEqual(A.supQuote(m, 'b'), { pr: 1.4, ln: '', own: false, no: false });
  assert.deepEqual(A.supQuote(marker('gn-360:601'), 'a'), { pr: 1.5, ln: 'https://a.example', own: false, no: false });
  assert.deepEqual(A.supQuote(marker('fl-164:001'), 'a'), { pr: 0, ln: '', own: false, no: false });
});

test('the cheapest supplier is marked, only when there are at least two prices to compare', () => {
  build({ u: { a: { n: 'A' }, b: { n: 'B' }, c: { n: 'C' } }, k: { f: { [KEY]: { a: [1.9, ''], b: [1.45, ''] } } } });
  assert.deepEqual(A.supQuotes(marker(KEY)).map(q => [q.id, q.best]), [['a', false], ['b', true], ['c', false]]);
  build({ u: { a: { n: 'A' }, b: { n: 'B' } }, k: { f: { [KEY]: { a: [1.9, ''] } } } });
  assert.ok(A.supQuotes(marker(KEY)).every(q => !q.best));
});

test('the price counts: prices of markers and of sets, per supplier', () => {
  build({ u: { a: { n: 'A' } }, k: { f: { 'gn-360:600': { a: [1, ''] }, 'gn-360:601': { a: [0, 'https://x.example'] } }, h: { 'fl-164': { a: [2, ''] } } } });
  assert.equal(A.supCount('a'), 2);
  assert.equal(A.supCount('zz'), 0);
});

test('the prices of the shopping list per set become the supplier « Ma boutique », once', () => {
  build({ k: { g: { 'gn-360': { pr: 1.2, ln: 'https://shop.example' }, 'fl-164': { ln: 'javascript:x' } } } });
  const p = A.supLegacy();
  assert.deepEqual(p.u, { shop: { n: 'Ma boutique' } });
  assert.deepEqual(p.k.h, { 'gn-360': { shop: [1.2, 'https://shop.example'] } });
  build({ k: { g: { 'gn-360': { pr: 1.2 } } }, u: { shop: { n: 'Ma boutique', z: 1 } } });
  assert.equal(A.supLegacy(), null, 'a deleted supplier is not brought back');
  build();
  assert.equal(A.supLegacy(), null, 'nothing to bring over');
});

test('the price text uses the decimal separator of the language, nothing without a price', () => {
  assert.deepEqual([0, 1.9, 2, 1.25].map(A.supPriceText), ['', '1,90', '2,00', '1,25']);
});

test('an amount is read with its currency and its spaces; what is not an amount is reported', () => {
  const read = s => A.parseAmount(s, 10000);
  assert.deepEqual(['4,90', '4,90 €', '4.90€', '€ 1 234,50', '1.234,50', '1,234.50', '12 CHF', 1.9, '', null].map(s => read(s).v), [4.9, 4.9, 4.9, 1234.5, 1234.5, 1234.5, 12, 1.9, 0, 0]);
  assert.ok(['4,90', '4,90 €', '', '0'].every(s => !read(s).err));
  assert.ok(['abc', '-2', '1,2,3', '10000', '4 90 7x'].every(s => read(s).err), 'not amounts');
  assert.equal(A.supNum('4,90 €'), 4.9, 'shipping typed with its currency is kept');
  assert.deepEqual(A.supRec(['1,50 €', '']), { pr: 1.5, ln: '' });
});

test('a supplier that does not sell a marker gives it no price, not even the price of its set, and is left out of the list', () => {
  build({ s: { [KEY]: [0, 1, 0] }, u: { a: { n: 'A' }, b: { n: 'B' } }, k: { h: { 'gn-360': { a: [1, ''], b: [2, ''] } }, f: { [KEY]: { a: [0, '', 1] } } } });
  assert.deepEqual(A.supQuote(marker(KEY), 'a'), { pr: 0, ln: '', own: true, no: true });
  assert.equal(A.supQuote(marker('gn-360:601'), 'a').pr, 1, 'the other markers of the set keep the price of the set');
  assert.deepEqual(A.cartPlan('best').groups.map(g => g.s.id), ['b']);
  assert.equal(A.cartPlan('one', 'a').unpriced.length, 1);
  assert.equal(A.supCount('a'), 1);
});
