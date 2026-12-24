/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Merging favourites and notes, hostile backups and very large notes.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const { mergePlan, applyPatch, inversePatch, norm, clone, mgEmpty, isObj } = A;
const canon = o => {
  if (Array.isArray(o) || !isObj(o)) return mgEmpty(o) ? undefined : o;
  const r = {};
  for (const k in o) { const v = canon(o[k]); if (v !== undefined) r[k] = v; }
  return Object.keys(r).length ? r : undefined;
};
const same = (a, b) => JSON.stringify(canon(a) || {}) === JSON.stringify(canon(b) || {});
const mine = () => norm({ m: { 'gn-360:612': { f: 1, n: '' }, 'gn-360:613': { f: 0, n: 'ma note' }, 'gn-360:614': { f: 1, n: 'garde' } } });
const theirs = () => norm({ m: {
  'gn-360:612': { f: 1, n: 'note de la sauvegarde' }, 'gn-360:613': { f: 1, n: 'autre note' }, 'gn-360:614': { f: 0, n: '' },
  'fl-164:001': { f: 1, n: '' }, 'fl-164:002': { f: 0, n: '' }, 'fl-164:003': { n: 'note seule' } } });

test('a note is added where mine is empty; my different note is kept', () => {
  const P = mergePlan(mine(), theirs());
  assert.equal(P.keep.m['gn-360:612'].n, 'note de la sauvegarde');
  assert.equal(P.keep.m['gn-360:612'].f, undefined);
  assert.equal(P.keep.m['gn-360:613'].f, 1);
  assert.equal(P.keep.m['gn-360:613'].n, undefined);
});

test('a backup value of 0 or empty never removes mine; neutral entries are skipped', () => {
  const P = mergePlan(mine(), theirs());
  assert.ok(!P.keep.m['gn-360:614'] && !P.keep.m['fl-164:002']);
  assert.ok(P.all.m['gn-360:614'] === undefined || (P.all.m['gn-360:614'].f === undefined && P.all.m['gn-360:614'].n === undefined));
  assert.equal(P.keep.m['fl-164:001'].f, 1);
  assert.equal(P.keep.m['fl-164:003'].n, 'note seule');
  assert.deepEqual(P.cat.m, { add: 3, diff: 1 });
});

test('"backup wins" replaces my note; keep / all are idempotent and can be undone', () => {
  const c = mine(), b = theirs(), P = mergePlan(c, b);
  assert.deepEqual([P.all.m['gn-360:613'].n, P.all.m['gn-360:613'].f], ['autre note', 1]);
  const aK = applyPatch(clone(c), P.keep), aA = applyPatch(clone(c), P.all);
  assert.deepEqual([aK.m['gn-360:613'].n, aK.m['gn-360:612'].n, aK.m['gn-360:614'].f], ['ma note', 'note de la sauvegarde', 1]);
  assert.equal(mergePlan(aK, b).add, 0);
  assert.equal(mergePlan(aA, b).add + mergePlan(aA, b).diff, 0);
  assert.ok(same(applyPatch(clone(aA), inversePatch(P.all, c)), c));
  assert.ok(same(applyPatch(clone(aK), inversePatch(P.keep, c)), c));
});

test('hostile backups cannot reach the prototype, and legitimate neighbours still come through', () => {
  const hostile = JSON.parse('{"m":{"__proto__":{"polluted":1},"constructor":{"prototype":{"polluted2":1}},"a:1":"str","b:2":null,"c:3":[1],'
    + '"d:4":{"f":"yes","n":12345},"e:5":{"__proto__":{"x":1},"f":1}},"s":{"__proto__":{"y":[1,0,0]},"z:1":[2,0,0]},"k":{"__proto__":{"q":{"w":1}}},"__proto__":{"top":1}}');
  assert.ok(Object.prototype.hasOwnProperty.call(hostile.m, '__proto__'), 'the test object really has an own __proto__ key');
  const P = mergePlan(mine(), norm(hostile)), st = applyPatch(norm({}), hostile);
  for (const k of ['polluted', 'polluted2', 'x', 'y', 'q', 'top', 'w']) assert.equal(({})[k], undefined, k);
  assert.equal(P.keep.s['z:1'][0], 2);
  assert.equal(P.keep.m['e:5'].f, 1);
  assert.equal(Object.prototype.hasOwnProperty.call(P.keep.m['e:5'], '__proto__'), false);
  assert.equal(st.m['e:5'].f, 1);
  assert.equal(Object.prototype.hasOwnProperty.call(st.m, '__proto__'), false);
});

test('a very large note is carried as is (the screen caps it at 500 characters when reading)', () => {
  const P = mergePlan(mine(), norm({ m: { 'x:1': { f: 1, n: 'x'.repeat(20000) } } }));
  assert.equal(P.keep.m['x:1'].n.length, 20000);
  assert.equal(A.mkNote('x'.repeat(20000)).length, A.NOTE_MAX);
});
