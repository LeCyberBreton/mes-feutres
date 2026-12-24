/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The patch engine: norm, applyPatch and inversePatch (the base of saving, undo and merging).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('norm makes any value a state with every part present', () => {
  const s = A.norm(null);
  assert.equal(s.v, 1);
  for (const k of ['s', 'c', 'e', 'p', 'f', 'j', 'k', 'm']) assert.deepEqual(s[k], {}, k);
  assert.deepEqual(A.norm({ s: 'bad', c: { a: 1 } }).s, {});
  assert.deepEqual(A.norm({ c: { a: 1 } }).c, { a: 1 });
});

test('applyPatch merges deeply and replaces leaves, arrays included', () => {
  const t = A.norm({ s: { 'a:1': [1, 0, 0] }, c: { 'a:2': 'AAAAAA' } });
  A.applyPatch(t, { s: { 'a:1': [3, 1, 0], 'b:2': [1, 0, 0] }, k: { q: { x: 2 } } });
  assert.deepEqual(t.s, { 'a:1': [3, 1, 0], 'b:2': [1, 0, 0] });
  assert.deepEqual(t.c, { 'a:2': 'AAAAAA' });
  assert.deepEqual(t.k, { q: { x: 2 } });
});

test('applyPatch copies the values it stores (later changes to the patch do not leak in)', () => {
  const t = A.norm({}), p = { s: { 'a:1': [1, 0, 0] } };
  A.applyPatch(t, p);
  p.s['a:1'][0] = 9;
  assert.equal(t.s['a:1'][0], 1);
});

test('applyPatch ignores undefined and keys that reach the prototype', () => {
  const t = A.norm({}), hostile = JSON.parse('{"s":{"__proto__":{"polluted":1},"a:1":[1,0,0]},"__proto__":{"top":1}}');
  A.applyPatch(t, hostile);
  A.applyPatch(t, { c: { x: undefined } });
  assert.equal(({}).polluted, undefined);
  assert.equal(({}).top, undefined);
  assert.deepEqual(t.s, { 'a:1': [1, 0, 0] });
  assert.equal('x' in t.c, false);
});

test('inversePatch gives the patch that undoes a change', () => {
  const cur = A.norm({ s: { 'a:1': [2, 0, 0] }, k: { cu: '€' } });
  const p = { s: { 'a:1': [5, 1, 0], 'b:1': [1, 0, 0] }, k: { cu: '$', q: { x: 3 } }, c: { 'a:1': 'FF0000' } };
  const after = A.applyPatch(A.clone(cur), p), back = A.applyPatch(A.clone(after), A.inversePatch(p, cur));
  assert.deepEqual(back.s['a:1'], [2, 0, 0]);
  assert.deepEqual(back.s['b:1'], [0, 0, 0]);
  assert.equal(back.k.cu, '€');
  assert.equal(back.k.q.x, 0);
  assert.equal(back.c['a:1'], '');
});

test('inversePatch does not follow hostile keys', () => {
  const inv = A.inversePatch(JSON.parse('{"m":{"__proto__":{"x":1},"a:1":{"f":1}}}'), A.norm({}));
  assert.equal(Object.prototype.hasOwnProperty.call(inv.m, '__proto__'), false);
  assert.deepEqual(inv.m['a:1'], { f: 0 });
});
