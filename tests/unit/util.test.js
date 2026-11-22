/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Generic helpers: HTML escaping, object guards, text folding, plurals, numbers, ids, URLs and dates.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('esc escapes the five HTML characters and tolerates null', () => {
  assert.equal(A.esc('<a href="x" onclick=\'y\'>&</a>'), '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;&lt;/a&gt;');
  assert.equal(A.esc(null), '');
  assert.equal(A.esc(undefined), '');
  assert.equal(A.esc(0), '0');
});

test('clone makes an independent deep copy', () => {
  const a = { x: { y: [1, 2] } }, b = A.clone(a);
  b.x.y.push(3);
  assert.deepEqual(a, { x: { y: [1, 2] } });
});

test('isObj is true for plain objects only', () => {
  assert.equal(A.isObj({}), true);
  for (const v of [null, [], 'a', 3, undefined]) assert.equal(A.isObj(v), false);
});

test('unsafeKey blocks the names that reach the prototype', () => {
  for (const k of ['__proto__', 'constructor', 'prototype']) assert.equal(A.unsafeKey(k), true);
  assert.equal(A.unsafeKey('name'), false);
});

test('fold removes accents and case, for searching', () => {
  assert.equal(A.fold('Éléphant À Côté'), 'elephant a cote');
  assert.equal(A.fold(null), '');
});

test('plural follows French (0 and 1 are singular) and English (only 1) rules', () => {
  assert.equal(A.plural(0, 'feutre', 'feutres'), '0 feutre');
  assert.equal(A.plural(1, 'feutre', 'feutres'), '1 feutre');
  assert.equal(A.plural(2, 'feutre', 'feutres'), '2 feutres');
  const E = load({ language: 'en-US' });
  assert.equal(E.plural(0, 'marker', 'markers'), '0 markers');
  assert.equal(E.plural(1, 'marker', 'markers'), '1 marker');
});

test('r2 rounds to two decimals; fmtNum formats with the language of the page', () => {
  assert.equal(A.r2(1.005 * 1000 / 1000 + 0.0049), 1.01);
  assert.equal(A.r2(2.5), 2.5);
  assert.equal(A.fmtNum(1234.5, false).replace(/\s/g, ''), '1234,50');
  assert.equal(load({ language: 'en-US' }).fmtNum(1234.5), '1,234.50');
});

test('rid gives distinct ids starting with u', () => {
  const ids = new Set(Array.from({ length: 200 }, () => A.rid()));
  assert.equal(ids.size, 200);
  for (const id of ids) assert.match(id, /^u[0-9a-z]{6,10}$/);
});

test('hostOf returns the host without www, or the text itself when it is not a URL', () => {
  assert.equal(A.hostOf('https://www.example.com/a?b=1'), 'example.com');
  assert.equal(A.hostOf('http://shop.example.org'), 'shop.example.org');
  assert.equal(A.hostOf('not a url'), 'not a url');
});

test('stamp is today as YYYY-MM-DD, where the person is', () => {
  const d = new Date(), want = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  assert.equal(A.stamp(), want);
});
