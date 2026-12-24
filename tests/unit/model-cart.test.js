/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list: prices, links, quantities, groups, totals, the text to share and the purchase patch.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const setup = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); };

test('parsePrice accepts "1,20", "1.2", "12" and refuses the rest', () => {
  assert.deepEqual(A.parsePrice('1,20'), { v: 1.2 });
  assert.deepEqual(A.parsePrice(' 1.2 € '), { v: 1.2 });
  assert.deepEqual(A.parsePrice('12'), { v: 12 });
  assert.deepEqual(A.parsePrice(''), { v: 0 });
  for (const bad of ['abc', '1,234', '123456', '1,2,3']) assert.equal(A.parsePrice(bad).err, 1, bad);
  assert.deepEqual(A.parsePrice('-3'), { v: 3 });          // symbols other than digits and separators are ignored ("1,20 €" works)
});

test('parseLink adds https://, and refuses scripts, other schemes, spaces and bare words', () => {
  assert.deepEqual(A.parseLink('example.com/x'), { v: 'https://example.com/x' });
  assert.deepEqual(A.parseLink('http://a.fr'), { v: 'http://a.fr' });
  assert.deepEqual(A.parseLink(''), { v: '' });
  for (const bad of ['javascript:alert(1)', 'data:text/html,x', 'ftp://a.fr/x', 'mailto:martin@example.com', 'two words.com', 'localhost', 'https://' + 'a'.repeat(700) + '.com'])
    assert.equal(A.parseLink(bad).err, 1, bad);
});

test('quantity, price, link and currency read the settings safely', () => {
  setup({ k: { cu: ' <$> ', q: { 'gn-360:600': 3, 'gn-360:601': 500, 'gn-360:602': -2 }, g: { 'gn-360': { pr: '2.5', ln: 'javascript:x' } } } });
  assert.deepEqual([A.kq('gn-360:600'), A.kq('gn-360:601'), A.kq('gn-360:602'), A.kq('none')], [3, 99, 1, 1]);
  assert.equal(A.kPrice('gn-360'), 2.5);
  assert.equal(A.kLink('gn-360'), '');
  assert.equal(A.kCur(), '$');
  setup();
  assert.equal(A.kCur(), '€');
  assert.equal(load({ language: 'en-US' }).kCur(), '$');
});

test('the list groups the out-of-stock and to-buy markers by set, with totals', () => {
  setup({ s: { 'gn-360:600': [0, 1, 0], 'gn-360:601': [0, 0, 1], 'fl-164:001': [0, 1, 0] }, k: { q: { 'gn-360:600': 2 }, g: { 'gn-360': { pr: 1.5, ln: 'https://shop.example/a' } } } });
  const gs = A.cartGroups(), t = A.cartTotals(gs);
  assert.deepEqual(gs.map(g => g.s.id), ['gn-360', 'fl-164']);
  assert.deepEqual([gs[0].q, gs[0].pr, gs[0].sub, gs[0].ln], [3, 1.5, 4.5, 'https://shop.example/a']);
  assert.deepEqual(t, { n: 3, pieces: 4, total: 4.5, unpriced: 1, priced: 1 });
});

test('cartText writes the list to share, and says when there is nothing to buy', () => {
  setup();
  assert.equal(A.cartText(), 'Rien à racheter.');
  setup({ s: { 'gn-360:600': [0, 1, 0], 'gn-360:601': [0, 0, 1] }, k: { q: { 'gn-360:600': 2 }, g: { 'gn-360': { pr: 1.5 } } } });
  const text = A.cartText().replace(/[\u00a0\u202f]/g, ' ');          // typographic spaces read as plain spaces
  assert.match(text, /^À racheter : 3 feutres · ≈ 4,50 €/);
  assert.match(text, /600 ×2 \(épuisé\), 601/);
  assert.match(text, /3 × 1,50 € = 4,50 €/);
});

test('boughtPatch puts the bought quantity back in reserve and clears the flags and the quantity', () => {
  setup({ s: { 'gn-360:600': [1, 1, 0] }, k: { q: { 'gn-360:600': 3 } } });
  const p = A.boughtPatch([A.mInfo(A.M.smap['gn-360'], '600')]);
  assert.deepEqual(p.s['gn-360:600'], [3, 0, 0]);
  assert.equal(p.k.q['gn-360:600'], 0);
  assert.deepEqual(A.stockPart('a:1', 5.7, 'x', 0).s['a:1'], [5, 1, 0]);
});
