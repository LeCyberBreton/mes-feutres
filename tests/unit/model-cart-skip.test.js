/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file An épuisé marker taken off the shopping list: it leaves the list and its counters, stays épuisé, and comes back on the list when asked.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const setup = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); };
const KEY = 'gn-360:605';
const info = () => A.mInfo(A.M.smap['gn-360'], '605');

test('an épuisé marker is on the list until it is taken off; it stays épuisé', () => {
  setup({ s: { [KEY]: [0, 1, 0] } });
  assert.equal(info().c, true);
  assert.equal(A.totals().cart, 1);
  setup({ s: { [KEY]: [0, 1, 0] }, k: { x: { [KEY]: 1 } } });
  assert.equal(info().c, false);
  assert.equal(info().o, 1);
  assert.equal(A.totals().cart, 0);
  assert.equal(A.totals().out, 1);
  assert.deepEqual(A.cartGroups(), []);
  setup({ s: { [KEY]: [0, 1, 1] }, k: { x: { [KEY]: 1 } } });
  assert.equal(info().c, true, '« acheter plus tard » keeps it on the list');
});

test('the mark is forgotten when the marker comes back, is épuisé again or is set to buy later', () => {
  setup({ s: { [KEY]: [0, 1, 0] }, k: { x: { [KEY]: 1 } } });
  assert.equal(A.stockPart(KEY, 1, 0, 0).k.x[KEY], 0, 'back in the collection');
  assert.equal(A.stockPart(KEY, 0, 1, 1).k.x[KEY], 0, 'to buy later');
  assert.equal(A.stockPart(KEY, 0, 1, 0).k, undefined, 'nothing else changes it');
  setup({ s: { [KEY]: [0, 0, 0] }, k: { x: { [KEY]: 1 } } });
  assert.equal(A.stockPart(KEY, 0, 1, 0).k.x[KEY], 0, 'épuisé again');
  setup({ s: { [KEY]: [0, 1, 0] } });
  assert.equal(A.stockPart(KEY, 1, 0, 0).k, undefined, 'no mark, nothing to forget');
});
