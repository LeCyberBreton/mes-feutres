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

test('the switch has two buttons, the shown section is pressed, and each shows its count', () => {
  const h = A.segHTML('pro', 5, 3);
  assert.match(h, /data-act="tab" data-k="col" aria-pressed="false" aria-label="Collection, 5 produits">Collection<span class="seg-n" aria-hidden="true">5<\/span>/);
  assert.match(h, /data-act="tab" data-k="pro" aria-pressed="true" aria-label="Projets, 3 projets">Projets<span class="seg-n" aria-hidden="true">3<\/span>/);
  assert.match(h, /role="group" aria-label="Affichage"/);
});

test('the switch has a handler, and a search always shows the collection', () => {
  assert.equal(typeof A.ACT.tab, 'function');
  A.ui.tab = 'pro'; A.ui.hq = '';
  assert.equal(A.homeTab(), 'pro');
  A.ui.hq = ' 61 ';
  assert.equal(A.homeTab(), 'col');
  A.ui.hq = ''; A.ui.tab = 'col';
});

test('in English the switch and the title speak English', () => {
  const E = load({ language: 'en-US' });
  assert.match(E.segHTML('col', 1, 0), /Projects<span/);
  assert.match(E.segHTML('col', 1, 0), /aria-label="View"/);
  assert.match(E.brandTitle(), /<span class="w1">My<\/span> <span class="w2">markers<\/span>/);
});

test('the counters keep their three buttons', () => {
  const h = A.tilesHTML({ out: 1, res: 2, sum: 2, cart: 3 });
  assert.deepEqual([...h.matchAll(/class="tile (\w+)"/g)].map(m => m[1]), ['out', 'res', 'buy']);
});
