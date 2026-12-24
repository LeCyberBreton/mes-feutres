/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The types of set, the ranges a project combines, and the glitter option: glitter is never proposed by itself.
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
const project = (list, extra) => Object.assign({ id: 'p', p: list.map((c, i) => (Array.isArray(c) ? [c[0], c[1], 100 * i, 200] : [c, '', 100 * i, 200])) }, extra);
const glitKey = () => 'lgel-72:' + first('lgel-72');

test('the glitter set of the catalogue is typed, the others are standard, and the person can change a type', () => {
  build();
  assert.deepEqual(['lgel-72', 'lgel-144', 'gn-360'].map(id => A.M.smap[id].type), ['glit', 'std', 'std']);
  build({ e: { 'lgel-72': { t: 'metal' }, 'gn-360': { t: 'nonsense' }, 'lgel-144': { t: 'glit' } } });
  assert.deepEqual(['lgel-72', 'gn-360', 'lgel-144'].map(id => A.M.smap[id].type), ['metal', 'std', 'glit']);
});

test('the person can add types of their own, which a deleted type no longer offers', () => {
  build({ t: { x1: { n: 'Pinceau' }, x2: { n: 'Craie', z: 1 }, x3: { n: '  ' } }, e: { 'cr-80': { t: 'x1' } } });
  assert.deepEqual(A.typeIds(), ['std', 'glit', 'metal', 'fluo', 'pastel', 'x1']);
  assert.deepEqual([A.typeName('x1'), A.typeName('glit'), A.typeName('x2')], ['Pinceau', 'Pailleté', '']);
  assert.equal(A.M.smap['cr-80'].type, 'x1');
});

test('nearest() can keep or leave out a type, and takes several kinds', () => {
  build();
  const g = col(glitKey()), n = h => A.nearest(h, Object.assign({ n: 400 }, h === undefined ? {} : {}));
  assert.ok(A.nearest(g, { n: 5 }).some(x => x.m.set.type === 'glit'));
  assert.ok(A.nearest(g, { n: 400, notType: 'glit' }).every(x => x.m.set.type !== 'glit'));
  assert.ok(A.nearest(g, { n: 400, type: 'glit' }).every(x => x.m.set.type === 'glit'));
  const ks = new Set(A.nearest(g, { n: 600, kinds: ['acrylic', 'gel'] }).map(x => x.m.set.product.kind));
  assert.deepEqual(Array.from(ks).sort(), ['acrylic', 'gel']);
  assert.equal(typeof n, 'function');
});

test('a project combines the kinds it lists; without a list it keeps its single kind', () => {
  build();
  assert.deepEqual(A.pjGroups(project([], { g: 'alcohol' })), ['alcohol']);
  assert.deepEqual(A.pjGroups(project([], { gr: ['gel', 'acrylic'], g: 'gel' })), ['acrylic', 'gel']);
  assert.deepEqual(A.pjGroups(project([], { gr: ['nope'], g: 'gel' })), ['gel']);
  assert.deepEqual(A.pjGroups(null), ['acrylic']);
});

test('the proposals come from every kind of the project, and never from a glitter set by themselves', () => {
  build();
  const p = project([col('gn-360:600'), col('cr-80:' + first('cr-80')), col(glitKey())], { gr: ['acrylic', 'alcohol', 'gel'], g: 'acrylic' });
  const rows = A.pjRows(p);
  assert.ok(rows.every(r => r.cands.every(c => c.m.set.type !== 'glit')));
  assert.ok(rows.every(r => !r.use || r.use.m.set.type !== 'glit'));
  assert.deepEqual(rows.map(r => r.glits.length), [0, 0, 0]);
  const only = A.pjRows(project([col('gn-360:600')], { gr: ['alcohol'], g: 'alcohol' }));
  assert.ok(only[0].cands.every(c => c.m.set.product.kind === 'alcohol'));
});

test('with the glitter option on, glitter markers are offered to swap in; a swap you chose is kept whatever the ranges', () => {
  build();
  const p = project([col(glitKey())], { gr: ['acrylic'], g: 'acrylic', pa: 1 });
  const [r] = A.pjRows(p);
  assert.ok(r.glits.length > 0 && r.glits.every(c => c.m.set.type === 'glit'));
  assert.equal(r.use.m.set.type === 'glit', false);
  const kept = A.pjRows(project([[col(glitKey()), glitKey()]], { gr: ['acrylic'], g: 'acrylic' }))[0];
  assert.deepEqual([kept.pick, kept.use.m.key], [true, glitKey()]);
});

test('a new project starts with the ranges and the glitter option of the latest one', () => {
  build();
  assert.deepEqual(A.pjStartExtra(), {});
  build({ j: { a: { at: 1, g: 'acrylic', gr: ['acrylic', 'gel'], pa: 1, p: [] }, b: { at: 0, g: 'alcohol', p: [] } } });
  assert.deepEqual(A.pjStartExtra(), { gr: ['acrylic', 'gel'], pa: 1 });
  assert.deepEqual(A.paStartKinds(), ['acrylic', 'gel']);
});

test('the A4 page uses the chosen kinds without the glitter set, and only what you have when asked', () => {
  build();
  const ids = A.paItems(['acrylic', 'gel'], false).map(i => i.id);
  assert.ok(ids.some(k => k.startsWith('gn-360:')) && ids.some(k => k.startsWith('lgel-144:')));
  assert.ok(!ids.some(k => k.startsWith('lgel-72:')) && !ids.some(k => k.startsWith('cr-80:')));
});

test('a backup keeps the types and the suppliers, and the merge counts them', () => {
  const st = A.norm({ t: { x: { n: 'Pinceau' } }, u: { s: { n: 'Boutique' } } });
  assert.ok(A.isObj(st.t) && A.isObj(st.u));
  assert.ok(A.parseBackup(JSON.stringify({ t: { x: { n: 'Pinceau' } } })));
  const plan = A.mergePlan(A.norm({}), st);
  assert.deepEqual([plan.cat.t.add, plan.cat.u.add], [1, 1]);
});
