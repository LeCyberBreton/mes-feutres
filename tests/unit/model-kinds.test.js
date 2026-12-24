/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The kinds of marker: the kind of each product, the guess from a name, and the search restricted to one kind.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); return A.M; };
const kindsOf = M => Object.fromEntries(M.prods.map(p => [p.id, p.kind]));

test('the catalogue says what each product is made of', () => {
  assert.deepEqual(kindsOf(build()), { 'chenrui-alcool': 'alcohol', 'flysea-zx1805': 'acrylic', 'guangna-acryl': 'acrylic', 'guangna-gel-hg': 'gel', 'languo-gel': 'gel', 'languo-gel-06': 'gel' });
});

test('the person can change the kind of a product; an unknown value and a product without one give « other »', () => {
  const M = build({ p: { 'languo-gel': { k: 'acrylic' }, 'chenrui-alcool': { k: 'nonsense' }, mine: { b: 'Ma marque', n: 'Mes feutres' }, posca: { b: 'Posca', n: 'PC-5M', k: 'acrylic' } } });
  assert.deepEqual([M.pmap['languo-gel'].kind, M.pmap['chenrui-alcool'].kind, M.pmap.mine.kind, M.pmap.posca.kind], ['acrylic', 'alcohol', 'other', 'acrylic']);
});

test('a product the person added takes its kind from its name until a kind is chosen', () => {
  const M = build({ p: { a: { b: 'Ohuhu', n: 'Feutres à alcool' }, b: { b: 'Posca', n: 'Marqueurs acryliques' }, c: { b: 'Ma marque', n: 'Mes feutres' }, d: { b: 'Ohuhu', n: 'Feutres à alcool', k: 'gel' } } });
  assert.deepEqual(['a', 'b', 'c', 'd'].map(id => M.pmap[id].kind), ['alcohol', 'acrylic', 'other', 'gel']);
});

test('a name that says « alcool », « acrylique » or « gel » tells the kind; other names tell nothing', () => {
  const g = A.kindGuess;
  assert.deepEqual(['Feutres à alcool', 'Alcohol markers', 'Marqueurs acryliques', 'Stylos gel 1 mm', 'Gel pens'].map(g), ['alcohol', 'alcohol', 'acrylic', 'gel', 'gel']);
  assert.deepEqual(['', 'Marqueurs 238 couleurs', 'Gélules', 'Angel'].map(g), ['', '', '', '']);
});

test('the kinds have names and make the choices of a form', () => {
  assert.deepEqual(A.kindOptions().map(o => o[0]), ['acrylic', 'alcohol', 'gel', 'other']);
  assert.deepEqual(A.kindOptions().map(o => o[1]), ['Acryliques', 'Alcool', 'Gel', 'Autres']);
  assert.equal(A.kindLabel('?'), '');
});

test('only the kinds that have markers with a colour are counted, with how many you still have', () => {
  build({ s: { 'cr-80:1': [0, 1, 0] } });
  const st = A.kindStats();
  assert.deepEqual(Object.keys(st).sort(), ['acrylic', 'alcohol', 'gel']);
  assert.equal(st.alcohol.n - st.alcohol.have, 1);
  assert.equal(st.acrylic.n, 360 + 164);
});

test('nearest() can be restricted to one kind: the nearest marker of that kind, never a marker of another', () => {
  build();
  const red = A.markerByKey('gn-360:600').color;
  assert.equal(A.nearest(red, { n: 1 })[0].m.key, 'gn-360:600');
  for (const kind of ['acrylic', 'alcohol', 'gel']) {
    const hits = A.nearest(red, { n: 20, kind });
    assert.equal(hits.length, 20);
    assert.ok(hits.every(h => h.m.set.product.kind === kind), kind);
  }
  assert.equal(A.nearest(red, { n: 5, kind: 'other' }).length, 0);
});

test('a product that changes kind moves its markers with it', () => {
  build({ p: { 'languo-gel': { k: 'alcohol' }, 'languo-gel-06': { k: 'alcohol' }, 'guangna-gel-hg': { k: 'alcohol' } } });
  const hits = A.nearest('E8352B', { n: 200, kind: 'alcohol' });
  assert.ok(hits.some(h => h.m.set.product.id === 'languo-gel'));
  assert.equal(A.nearest('E8352B', { n: 5, kind: 'gel' }).length, 0);
});
