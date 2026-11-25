/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The bottom bar of the home screen: its four buttons and the handlers behind them.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const html = A.bbarHTML();
const acts = [...html.matchAll(/<button class="([^"]*)" data-act="(\w+)"/g)].map(m => ({ cls: m[1], act: m[2] }));

test('the bar has Collection, Scanner, À racheter and Menu, in that order', () => {
  assert.deepEqual([...html.matchAll(/<span>([^<]+)<\/span>/g)].map(m => m[1]), ['Collection', 'Scanner', 'À racheter', 'Menu']);
  assert.deepEqual(acts.map(a => a.act), ['bhome', 'scan', 'tile', 'hmenu']);
});

test('Scanner is the large button, and À racheter opens the shopping list', () => {
  assert.deepEqual(acts.filter(a => /\bscan\b/.test(a.cls)).map(a => a.act), ['scan']);
  assert.match(html, /data-act="tile" data-k="cart"/);
});

test('every button of the bar has a handler', () => {
  for (const { act } of acts) assert.equal(typeof A.ACT[act], 'function', act);
});

test('the bar is a labelled navigation, and the page it shows is the current one', () => {
  assert.match(html, /^<nav class="bbar" aria-label="Barre du bas">/);
  assert.match(html, /data-act="bhome" aria-current="page"/);
});

test('in English the bar speaks English', () => {
  const E = load({ language: 'en-US' });
  assert.deepEqual([...E.bbarHTML().matchAll(/<span>([^<]+)<\/span>/g)].map(m => m[1]), ['Collection', 'Scan', 'Shopping list', 'Menu']);
});
