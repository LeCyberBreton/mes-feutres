/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The kind of markers of a project: which one it starts with, and that its proposals never mix two kinds.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
/** The GuangNa High Gloss gel pens are put away: with them gel holds the most markers, and these tests start from acrylic. */
const build = state => { const s = state || {}; A.set('S', A.norm(Object.assign({}, s, { p: Object.assign({ 'guangna-gel-hg': { z: 1 } }, s.p) }))); A.set('M', A.buildModel()); };
const col = key => A.markerByKey(key).color;
const first = id => A.M.smap[id].list[0];
const kindsOf = rows => rows.map(r => r.use && r.use.m.set.product.kind);
/** A project of the given colours (hex, or [hex, marker key]) and, optionally, its kind. */
const project = (list, g) => ({ id: 'p', g, p: list.map((c, i) => (Array.isArray(c) ? [c[0], c[1], 100 * i, 200] : [c, '', 100 * i, 200])) });

test('a new project starts with the kind of the latest project, else with the kind of which you have the most', () => {
  build();
  assert.deepEqual(A.pjKinds(), ['acrylic', 'alcohol', 'gel']);
  assert.equal(A.pjStartGroup(), 'acrylic');
  build({ j: { a: { at: 1, g: 'alcohol', p: [] }, b: { at: 2, g: 'gel', p: [] }, c: { at: 3, p: [] }, d: { at: 4, g: 'other', p: [] } } });
  assert.equal(A.pjStartGroup(), 'gel');
  build({ p: { 'guangna-acryl': { z: 1 }, 'flysea-zx1805': { z: 1 } } });
  assert.equal(A.pjStartGroup(), 'gel');
});

test('a project keeps its kind while you have markers of it; otherwise its first hand pick, then the biggest kind', () => {
  build();
  assert.equal(A.pjGroup(project([], 'alcohol')), 'alcohol');
  assert.equal(A.pjGroup(project([], 'other')), 'acrylic');
  assert.equal(A.pjGroup(project([[col('gn-360:600'), 'cr-80:' + first('cr-80')]])), 'alcohol');
  assert.equal(A.pjGroup(project([[col('gn-360:600'), 'nope:1']])), 'acrylic');
  assert.equal(A.pjGroup(null), 'acrylic');
});

test('without any marker that has a colour there is no kind, and nothing restricts the proposals', () => {
  build({ p: { 'guangna-acryl': { z: 1 }, 'flysea-zx1805': { z: 1 }, 'chenrui-alcool': { z: 1 }, 'languo-gel': { z: 1 }, 'languo-gel-06': { z: 1 } } });
  assert.deepEqual([A.pjKinds(), A.pjGroup(project([])), A.pjStartGroup()], [[], '', '']);
});

test('the proposals of a project are all of its kind: the colour of an alcohol marker gets an acrylic one in an acrylic project', () => {
  build();
  const hexes = [col('cr-80:' + first('cr-80')), col('lgel-144:' + first('lgel-144')), col('gn-360:600')];
  for (const kind of ['acrylic', 'alcohol', 'gel']) {
    const rows = A.pjRows(project(hexes, kind));
    assert.deepEqual(kindsOf(rows), [kind, kind, kind], kind);
    assert.ok(rows.every(r => r.cands.every(c => c.m.set.product.kind === kind) && (!r.alt || r.alt.m.set.product.kind === kind)), kind);
  }
});

test('the exact marker of another kind is not proposed, but is when the project is on that kind', () => {
  build();
  const key = 'cr-80:' + first('cr-80'), hex = col(key);
  assert.notEqual(A.pjRows(project([hex], 'acrylic'))[0].use.m.key, key);
  const [r] = A.pjRows(project([hex], 'alcohol'));
  assert.deepEqual([r.use.m.key, Math.round(r.use.d)], [key, 0]);
});

test('a marker picked by hand in another kind is left out while the project is on a kind, and comes back with it', () => {
  build();
  const pick = 'cr-80:' + first('cr-80'), hex = col('gn-360:600');
  const list = [[hex, pick]];
  const [on] = A.pjRows(project(list, 'alcohol')), [off] = A.pjRows(project(list, 'acrylic'));
  assert.deepEqual([on.pick, on.use.m.key], [true, pick]);
  assert.deepEqual([off.pick, off.use.m.set.product.kind], [false, 'acrylic']);
  assert.equal(list[0][1], pick);
});

test('what is épuisé in the kind shows as the missing ideal one, never a marker of another kind', () => {
  build({ s: { 'gn-360:600': [0, 1, 0] } });
  const [r] = A.pjRows(project([col('gn-360:600')], 'acrylic'));
  assert.equal(r.miss.m.key, 'gn-360:600');
  assert.equal(r.use.m.set.product.kind, 'acrylic');
  const [other] = A.pjRows(project([col('gn-360:600')], 'gel'));
  assert.equal(other.miss, null);
});
