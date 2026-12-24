/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Numbers already coloured: a key that survives removed and re-read colours, the order of the rows,
 * the progress bar, and « À la table » in the order of the boxes.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
A.set('S', A.norm({}));
A.set('M', A.buildModel());

test('a colour is known by its number on a page, else by its place on the photo', () => {
  assert.equal(A.pjDoneKey(['B8A07E', 'gn-360:601', null, null, 12]), 'n12');
  assert.equal(A.pjDoneKey(['B8A07E', '', 120, 340]), '120,340');
  const p = { dn: { n12: 1, '120,340': 0 } };
  assert.equal(A.pjIsDone(p, ['x', '', null, null, 12]), true);
  assert.equal(A.pjIsDone(p, ['x', '', 120, 340]), false);
  assert.equal(A.pjIsDone({}, ['x', '', 1, 2]), false);
  assert.equal(A.pjIsDone({ dn: 'junk' }, ['x', '', 1, 2]), false);
});

test('the colours still to colour come first, in their order, then the ones done', () => {
  const rows = [{ i: 0, dn: true }, { i: 1 }, { i: 2, dn: true }, { i: 3 }];
  assert.deepEqual(A.pjDoneOrder(rows).map(r => r.i), [1, 3, 0, 2]);
});

test('the progress counts the colours done and offers to finish only when all are done', () => {
  A.set('dynPct', () => 'pw');                          /* no style sheet here */
  const p = { st: 0 }, rows = [{ dn: true }, { dn: false }];
  const half = A.pjProgHTML(p, rows);
  assert.match(half, /Colorié : 1 sur 2/);
  assert.doesNotMatch(half, /Marquer terminé/);
  assert.match(A.pjProgHTML(p, [{ dn: true }, { dn: true }]), /Marquer terminé/);
  assert.doesNotMatch(A.pjProgHTML({ st: 1 }, [{ dn: true }]), /Marquer terminé/);
  assert.equal(A.pjProgHTML(p, []), '');
});

test('« À la table » lists the markers in the order of the boxes', () => {
  const set = A.M.smap['gn-360'], nums = set.list.slice(0, 3);
  const p = { id: 'p', a: 1, m: 3, g: 'acrylic', p: [nums[2], nums[0], nums[1]].map((n, k) => [A.markerByKey('gn-360:' + n).color.replace('#', ''), 'gn-360:' + n, null, null, k + 1]) };
  assert.deepEqual(A.pjTableRows(p).map(r => r.use.m.num), nums);
});

test('a small card says « 7 sur 18 », the wide one adds « coloriées », and a project not started its number of colours', () => {
  const p = { id: 'p', n: 'Bateau', p: Array.from({ length: 18 }, (_, i) => ['AABBCC', '', i, i]), dn: {} };
  assert.match(A.pjCard(p), /<small>18 couleurs<\/small>/);
  for (let i = 0; i < 7; i++) p.dn[i + ',' + i] = 1;
  assert.match(A.pjCard(p), /<small>7 sur 18<\/small>/);
  assert.match(A.pjCard(p, 'pj-go'), /<small>7 sur 18 coloriées<\/small>/);
});
