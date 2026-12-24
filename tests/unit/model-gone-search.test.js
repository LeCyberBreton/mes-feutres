/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file What you do not have: the search among the markers of removed sets, the stock rule, and the projects that picked them.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
/** Replaces the state and rebuilds the model, the way renderAll() does. */
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); return A.M; };
/** Applies a patch to the state and rebuilds the model, the way change() and renderAll() do. */
const apply = patch => { A.applyPatch(A.S, patch); A.set('M', A.buildModel()); return A.M; };
/** Colour of the first marker of a set. */
const redOf = id => A.markerByKey(id + ':' + A.M.smap[id].list[0]).color;

test('the markers of the sets you do not have are searched on their own: they are what you could buy', () => {
  build();
  const hex = redOf('cr-80');
  assert.equal(A.nearest(hex, { pool: 'gone' }).length, 0);
  assert.equal(A.nearest(hex, { n: 1 })[0].m.key.startsWith('cr-80:'), true);
  apply(A.deletePatch(A.M.smap['cr-80']));
  assert.ok(A.nearest(hex, { n: 20 }).every(x => !x.m.set.gone), 'your own markers are never from a removed set');
  const buy = A.nearest(hex, { pool: 'gone', n: 3 });
  assert.equal(buy[0].m.set.id, 'cr-80');
  assert.ok(buy[0].d < 0.5 && buy[0].m.set.gone);
  assert.equal(A.nearest(hex, { pool: 'all', n: 1 })[0].m.set.id, 'cr-80');
  assert.equal(A.nearest(hex, { pool: 'gone', kind: 'acrylic' }).length, 0, 'the kind filter applies to what you could buy too');
});

test('a removed set that is épuisé in the stock data still counts as something to buy, but never as stock', () => {
  build({ s: { 'cr-80:1': [0, 1, 0] } });
  const m = A.markerByKey('cr-80:1');
  apply(A.deletePatch(A.M.smap['cr-80']));
  assert.equal(A.nearest(m.color, { pool: 'gone', stock: true, n: 1 })[0].m.key, 'cr-80:1');
  assert.equal(A.nearest(m.color, { stock: true, n: 1 })[0].m.set.gone, undefined);
});

test('the projects that picked a marker of a set by hand are counted', () => {
  build({ j: { a: { at: 1, p: [['E8352B', 'cr-80:3', 1, 1], ['F4D03F', '', 2, 2]] }, b: { at: 2, p: [['E8352B', 'gn-360:600', 1, 1]] }, c: { at: 3, z: 1, p: [['E8352B', 'cr-80:4', 1, 1]] } } });
  assert.equal(A.setProjects(A.M.smap['cr-80']), 1);
  assert.equal(A.setProjects(A.M.smap['gn-360']), 1);
  assert.equal(A.setProjects(A.M.smap['lg-238']), 0);
});
