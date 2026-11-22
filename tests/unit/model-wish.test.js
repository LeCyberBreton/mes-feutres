/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Sets to buy: the shopping list takes whole sets, its badge and its text, and how a set leaves the list.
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

test('a set on the shopping list counts as something to buy; coming back to the collection takes it off the list', () => {
  build({ e: { 'fl-164': { z: 1 }, 'cr-80': { z: 1 } }, k: { w: { 'fl-164': 1 } } });
  assert.deepEqual(A.wishSets().map(s => s.id), ['fl-164']);
  assert.equal(A.totals().cart, 1, 'the badge of the shopping list counts the set');
  assert.match(A.cartText(), /Coffrets à acheter :\nFlysea Marqueurs fins 0,7–1 mm \(ZX-1805\) \(164\)/);
  const p = A.restorePatch(A.goneSets().find(s => s.id === 'fl-164'));
  assert.deepEqual(p, { e: { 'fl-164': { z: 0 } }, k: { w: { 'fl-164': 0 } } });
  apply(p);
  assert.deepEqual([A.wishSets().length, A.totals().cart, A.cartText()], [0, 0, 'Rien à racheter.']);
});

test('a set to buy is listed after the markers to buy, with its shop link', () => {
  build({ e: { 'fl-164': { z: 1 } }, s: { 'gn-360:600': [0, 1, 0] }, k: { w: { 'fl-164': 1 }, g: { 'fl-164': { ln: 'https://example.org/boite' } } } });
  const lines = A.cartText().split('\n');
  assert.ok(lines[0].startsWith('À racheter :'));
  assert.equal(lines[lines.length - 2], 'Coffrets à acheter :');
  assert.ok(lines[lines.length - 1].endsWith('https://example.org/boite'));
  assert.equal(A.totals().cart, 2);
});

test('only catalogue sets can be on the list: a deleted set of your own never is', () => {
  build({ p: { mine: { b: 'Ma marque', n: 'Mes feutres' } }, e: { mine1: { p: 'mine', n: 'Mes 12', u: '1-12', z: 1 } }, k: { w: { mine1: 1, nope: 1 } } });
  assert.deepEqual(A.wishSets(), []);
});
