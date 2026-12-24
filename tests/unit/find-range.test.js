/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « by range » view of the colour search: one group per product, the filters, and what you do not have.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); return A.M; };
const apply = patch => { A.applyPatch(A.S, patch); A.set('M', A.buildModel()); };
const color = key => A.markerByKey(key).color;
const ids = gs => gs.map(g => g.P.id);

test('every range appears once, with at most three markers, the closest first; the ranges are in the order of their best match', () => {
  build();
  const gs = A.rangeGroups(color('gn-360:600'), { max: 16, own: 'all' });
  assert.equal(new Set(ids(gs)).size, gs.length);
  assert.equal(gs[0].P.id, 'guangna-acryl');
  assert.equal(gs[0].items[0].d, 0);
  for (const g of gs) {
    assert.ok(g.items.length >= 1 && g.items.length <= 3);
    assert.deepEqual(g.items.map(x => x.d), g.items.map(x => x.d).sort((a, b) => a - b));
    assert.ok(g.items.every(x => x.m.set.product.id === g.P.id && x.d <= 16));
  }
  assert.deepEqual(gs.map(g => g.items[0].d), gs.map(g => g.items[0].d).slice().sort((a, b) => a - b));
});

test('the exactness levels narrow the answer: fewer ranges, and no marker farther than the level', () => {
  build();
  const hex = color('fl-164:' + A.M.smap['fl-164'].list[10]), n = max => A.rangeGroups(hex, { max, own: 'all' });
  assert.deepEqual(A.RANGE_LEVELS, [3, 6, 10, 16]);
  assert.ok(n(16).length >= n(10).length && n(10).length >= n(6).length && n(6).length >= n(3).length);
  assert.ok(n(3).every(g => g.items.every(x => x.d <= 3)));
  assert.ok(n(3).some(g => g.P.id === 'flysea-zx1805'), 'the marker itself is in its own range');
});

test('« Only mine » leaves out the markers that are épuisé; « all » keeps them', () => {
  build({ s: { 'gn-360:600': [0, 1, 0] } });
  const hex = color('gn-360:600'), first = o => A.rangeGroups(hex, Object.assign({ max: 3 }, o)).find(g => g.P.id === 'guangna-acryl');
  assert.equal(first({ own: 'all' }).items[0].m.key, 'gn-360:600');
  assert.notEqual(first({ own: 'mine' }) && first({ own: 'mine' }).items[0].m.key, 'gn-360:600');
});

test('« to buy » only looks at the sets you took out; without any there is nothing to buy', () => {
  build();
  const hex = color('cr-80:' + A.M.smap['cr-80'].list[3]);
  assert.deepEqual(A.rangeGroups(hex, { max: 16, own: 'buy' }), []);
  apply(A.deletePatch(A.M.smap['cr-80']));
  const gs = A.rangeGroups(hex, { max: 16, own: 'buy' });
  assert.deepEqual(ids(gs), ['chenrui-alcool']);
  assert.ok(gs[0].items[0].m.set.gone && gs[0].items[0].d === 0);
  assert.ok(!ids(A.rangeGroups(hex, { max: 16, own: 'mine' })).includes('chenrui-alcool'));
  assert.ok(ids(A.rangeGroups(hex, { max: 16, own: 'all' })).includes('chenrui-alcool'));
});

test('a kind of marker and a marker to skip can be left out', () => {
  build();
  const hex = color('gn-360:600');
  assert.ok(A.rangeGroups(hex, { max: 16, own: 'all', kind: 'gel' }).every(g => g.P.kind === 'gel'));
  const skipped = A.rangeGroups(hex, { max: 3, own: 'all', skip: 'gn-360:600' });
  assert.ok(skipped.every(g => g.items.every(x => x.m.key !== 'gn-360:600')));
});

test('the kinds offered are those of your sets and those of the sets you could buy', () => {
  build();
  assert.deepEqual(A.rangeKinds(), ['acrylic', 'alcohol', 'gel']);
  apply(A.deletePatch(A.M.smap['cr-80']));
  assert.deepEqual(A.rangeKinds(), ['acrylic', 'alcohol', 'gel'], 'alcohol is still there, to buy');
});
