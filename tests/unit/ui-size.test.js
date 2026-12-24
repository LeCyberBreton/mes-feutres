/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading in comfort: a number is readable on every colour of the catalogue, and the display « Grand » is kept.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, catalogue } = require('./loader');

test('the number of every marker of the catalogue has a contrast of at least 4.5 with its colour', () => {
  const A = load(), ratio = (a, b) => { const x = A.lum(a), y = A.lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const colours = catalogue().products.flatMap(p => p.sets.flatMap(s => Object.values(s.colors)));
  assert.ok(colours.length > 900);
  for (const c of colours) assert.ok(ratio(c, A.textOn(c).slice(1)) >= 4.5, c);
});

test('the display is Normal until « Grand » is chosen, and anything unknown is Normal', () => {
  const A = load();
  assert.equal(A.getSize(), 'normal');
  A.setSize('big');
  assert.equal(localStorage.getItem('feutres-size'), 'big');
  assert.equal(A.getSize(), 'big');
  localStorage.setItem('feutres-size', 'enormous');
  assert.equal(A.getSize(), 'normal');
  A.setSize('normal');
  assert.equal(A.getSize(), 'normal');
});

test('a message leaves the time to read it, and more when it can be undone', () => {
  const A = load();
  assert.ok(A.TOAST_READ >= 5000);
  assert.ok(A.TOAST_UNDO >= 12000);
});
