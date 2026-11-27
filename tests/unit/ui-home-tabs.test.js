/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The title of the home screen and the switch between the collection and the projects.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('the title is the mark, then « Mes » and « feutres » as two words', () => {
  const h = A.brandTitle();
  assert.match(h, /<svg class="bm"[^>]*aria-hidden="true"/);
  assert.match(h, /<h1><span class="w1">Mes<\/span> <span class="w2">feutres<\/span><\/h1>/);
  assert.equal((h.match(/<circle class="d\d"/g) || []).length, 6);
});

test('the app opens on the projects', () => {
  assert.equal(load().ui.tab, 'pro');
});

test('the sections have a handler, and a search always shows the collection', () => {
  assert.equal(typeof A.ACT.tab, 'function');
  A.ui.tab = 'pro'; A.ui.hq = '';
  assert.equal(A.homeTab(), 'pro');
  A.ui.hq = ' 61 ';
  assert.equal(A.homeTab(), 'col');
  A.ui.hq = ''; A.ui.tab = 'pro';
});

test('in English the title speaks English', () => {
  const E = load({ language: 'en-US' });
  assert.match(E.brandTitle(), /<span class="w1">My<\/span> <span class="w2">markers<\/span>/);
});

test('the counters keep their three buttons', () => {
  const h = A.tilesHTML({ out: 1, res: 2, sum: 2, cart: 3 });
  assert.deepEqual([...h.matchAll(/class="tile (\w+)"/g)].map(m => m[1]), ['out', 'res', 'buy']);
});
