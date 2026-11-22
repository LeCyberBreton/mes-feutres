/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Merging a backup into the current state: what is added, what differs, idempotence and undo.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const { mergePlan, applyPatch, inversePatch, norm, clone, isObj, mgEmpty } = A;

// canonical form: empty leaves dropped, so "absent" and "neutral" compare equal
const canon = o => {
  if (Array.isArray(o)) return mgEmpty(o) ? undefined : o;
  if (!isObj(o)) return mgEmpty(o) ? undefined : o;
  const r = {};
  for (const k in o) { const v = canon(o[k]); if (v !== undefined) r[k] = v; }
  return Object.keys(r).length ? r : undefined;
};
const same = (a, b) => JSON.stringify(canon(a) || {}) === JSON.stringify(canon(b) || {});

const cur = () => norm({
  s: { 'gn-360:612': [2, 0, 0], 'gn-360:613': [0, 1, 0], 'fl-164:088': [1, 0, 1] }, c: { 'gn-360:700': 'AABBCC' },
  e: { u1: { p: 'p1', n: 'Mon coffret', u: '1-10' } }, p: { p1: { b: 'Marque', n: 'Produit' } }, f: { w: 1 }, k: { cu: '€', q: { 'gn-360:613': 3 } }
});
const bk = () => norm({
  s: { 'gn-360:612': [5, 0, 0], 'gn-360:613': [0, 1, 0], 'fl-164:088': [1, 0, 1], 'fl-164:001': [3, 0, 0], 'fl-164:002': [0, 0, 0], 'fl-164:003': [0, 1, 0] },
  c: { 'gn-360:700': 'AABBCC', 'gn-360:701': '112233', 'gn-360:702': '' },
  e: { u1: { p: 'p1', n: 'Mon coffret', u: '1-12' }, u2: { p: 'p1', n: 'Autre', u: '1-5' }, zz: { z: 1 } },
  p: { p1: { b: 'Marque', n: 'Produit' }, p2: { b: 'Nouvelle', n: 'Marque' } }, f: { w: 1 },
  j: { j1: { n: 'Mandala', no: 'notes', st: 0, at: 1, t: 'data:xx', p: [['112233', 'fl-164:001', 100, 200]] } },
  k: { cu: '$', q: { 'gn-360:613': 3, 'fl-164:003': 2 }, g: { 'fl-164': { pr: 1.2, ln: 'https://x.example/a' } } }
});

test('the current state is never modified by planning', () => {
  const c = cur(), before = clone(c);
  mergePlan(c, bk());
  assert.deepEqual(c, before);
});

test('stock: new entries are kept, conflicts are only in "all", neutral entries are skipped', () => {
  const P = mergePlan(cur(), bk());
  assert.ok(P.keep.s['fl-164:001'] && P.keep.s['fl-164:003'] && !P.keep.s['gn-360:612'] && !P.keep.s['fl-164:002']);
  assert.deepEqual(P.cat.s, { add: 2, diff: 1 });
  assert.equal(P.rows.length, 1);
  assert.equal(P.rows[0].key, 'gn-360:612');
  assert.equal(P.rows[0].a[0], 2);
  assert.equal(P.rows[0].b[0], 5);
});

test('colours, sets, projects and the shopping list are brought over by category', () => {
  const P = mergePlan(cur(), bk());
  assert.ok(P.keep.c['gn-360:701'] === '112233' && !P.keep.c['gn-360:702']);
  assert.deepEqual(P.cat.c, { add: 1, diff: 0 });
  assert.ok(P.keep.e.u2 && !P.keep.e.zz && !(P.keep.e.u1 && P.keep.e.u1.u));
  assert.deepEqual(P.cat.e, { add: 2, diff: 2 });
  assert.ok(P.all.e.zz.z === 1 && P.all.e.u1.u === '1-12');
  assert.equal(P.keep.j.j1.n, 'Mandala');
  assert.equal(P.cat.j.add, 1);
  assert.ok(P.keep.k.q['fl-164:003'] === 2 && !P.keep.k.q['gn-360:613'] && P.keep.k.g['fl-164'].pr === 1.2);
  assert.ok(!P.keep.k.cu && P.all.k.cu === '$');
});

test('flags and the version number are never merged', () => {
  const P = mergePlan(cur(), bk());
  assert.ok(!P.keep.f && !P.all.f && !P.keep.v);
});

test('"keep mine" is idempotent: nothing is left to add afterwards', () => {
  const P = mergePlan(cur(), bk()), a1 = applyPatch(clone(cur()), P.keep);
  assert.equal(a1.s['gn-360:612'][0], 2);
  assert.equal(a1.s['fl-164:001'][0], 3);
  const p2 = mergePlan(a1, bk());
  assert.equal(p2.add, 0);
  assert.equal(p2.diff, P.diff);
});

test('"backup wins" makes both states identical', () => {
  const P = mergePlan(cur(), bk()), a2 = applyPatch(clone(cur()), P.all);
  assert.ok(a2.s['gn-360:612'][0] === 5 && a2.e.u1.u === '1-12' && a2.e.zz.z === 1 && a2.k.cu === '$');
  const p3 = mergePlan(a2, bk());
  assert.equal(p3.add + p3.diff, 0);
});

test('both choices can be undone with inversePatch', () => {
  const P = mergePlan(cur(), bk());
  assert.ok(same(applyPatch(applyPatch(clone(cur()), P.all), inversePatch(P.all, cur())), cur()));
  assert.ok(same(applyPatch(applyPatch(clone(cur()), P.keep), inversePatch(P.keep, cur())), cur()));
});

test('edge cases: empty backup, empty state, garbage and old 2-element stock arrays', () => {
  assert.equal(mergePlan(cur(), norm({})).add + mergePlan(cur(), norm({})).diff, 0);
  assert.ok(mergePlan(norm({}), bk()).add > 0);
  assert.ok(mergePlan(cur(), { s: { 'x:1': 'zzz', 'x:2': null, 'x:3': [1] }, c: 5 }).add >= 0);
  assert.equal(mergePlan(norm({ s: { 'a:1': [2, 0] } }), norm({ s: { 'a:1': [2, 0, 0] } })).diff, 0);
});
