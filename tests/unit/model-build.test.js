/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The model built from the catalogue and the state: products, sets, markers, statistics.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); return A.M; };

test('the catalogue gives six products and sixteen sets', () => {
  const M = build();
  assert.equal(M.prods.length, 6);
  assert.equal(Object.keys(M.smap).length, 16);
  assert.equal(M.smap['gn-360'].list.length, 360);
  assert.equal(M.smap['gn-360'].list[0], '600');
  assert.equal(M.smap['fl-164'].list.length, 164);
});

test('a marker carries its stock, colour, favourite and note from the state', () => {
  build({ s: { 'gn-360:612': [3, 1, 1] }, m: { 'gn-360:612': { f: 1, n: 'ma note' } }, c: { 'gn-360:613': 'abcdef' } });
  const m = A.mInfo(A.M.smap['gn-360'], '612'), c = A.mInfo(A.M.smap['gn-360'], '613'), none = A.mInfo(A.M.smap['gn-360'], '614');
  assert.deepEqual([m.key, m.r, m.o, m.b, m.fav, m.note], ['gn-360:612', 3, 1, 1, 1, 'ma note']);
  assert.equal(c.color, 'ABCDEF');
  assert.deepEqual([none.r, none.o, none.b, none.fav, none.note], [0, 0, 0, 0, '']);
  assert.match(none.color, /^[0-9A-F]{6}$|^$/);
});

test('markerByKey finds a marker, and refuses unknown keys', () => {
  build();
  assert.equal(A.markerByKey('gn-360:612').num, '612');
  for (const k of ['nope:1', 'gn-360:99999', 'gn-360', ':1', '']) assert.equal(A.markerByKey(k), null, k);
});

test('a custom product and set are added; a deleted one (z) disappears; excluded numbers are hidden', () => {
  const M = build({
    p: { pc: { b: 'Ma marque', n: 'Mon produit' }, 'languo-gel': { z: 1 } },
    e: { uc: { p: 'pc', n: 'Mon coffret', u: '1-5' }, 'gn-360': { x: ['600', '601'] }, 'fl-164': { z: 1 } }
  });
  assert.ok(M.pmap.pc && M.pmap.pc.custom && M.pmap.pc.brand === 'Ma marque');
  assert.equal(M.pmap['languo-gel'], undefined);
  assert.deepEqual(M.smap.uc.list, ['1', '2', '3', '4', '5']);
  assert.equal(M.smap['fl-164'], undefined);
  assert.equal(M.smap['gn-360'].list.length, 358);
  assert.equal(M.smap['gn-360'].hidden, 2);
});

test('setStats and totals add up reserve, out of stock, purchases, favourites and notes', () => {
  build({ s: { 'gn-360:600': [2, 0, 0], 'gn-360:601': [0, 1, 0], 'gn-360:602': [4, 0, 1], 'gn-360:603': [1, 1, 0] }, m: { 'gn-360:600': { f: 1, n: 'x' } } });
  const st = A.setStats(A.M.smap['gn-360']);
  assert.deepEqual([st.total, st.out, st.res, st.sum, st.buy, st.cart, st.fav, st.note], [360, 2, 3, 7, 1, 3, 1, 1]);
  const t = A.totals();
  assert.deepEqual([t.out, t.res, t.sum, t.cart, t.fav, t.note], [2, 3, 7, 3, 1, 1]);
  assert.equal(t.all, Object.values(A.M.smap).reduce((n, s) => n + s.list.length, 0));
});

test('set names: short form drops the word "couleurs", full form adds the tag', () => {
  assert.equal(A.shortName('72 couleurs'), '72');
  assert.equal(A.shortName('24 colors'), '24');
  assert.equal(A.setFull({ name: '72 couleurs', tag: 'SG' }), '72 couleurs · SG');
  assert.equal(A.setShort({ name: '72 couleurs', tag: 'SG' }), '72 · SG');
  assert.equal(A.setShort({ name: '24 couleurs', tag: '' }), '24');
});
