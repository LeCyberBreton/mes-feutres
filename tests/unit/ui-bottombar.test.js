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
const acts = [...html.matchAll(/<button class="([^"]*)" data-act="(\w+)"(?: data-k="(\w+)")?/g)].map(m => ({ cls: m[1], act: m[2], k: m[3] }));
const names = h => [...h.matchAll(/<span>([^<]+?)\s*(?:<b|<\/span>)/g)].map(m => m[1].trim());

test('the bar has Accueil, Feutres, Courses and Menu, in that order, and no Scanner', () => {
  assert.deepEqual(names(html), ['Accueil', 'Feutres', 'Courses', 'Menu']);
  assert.deepEqual(acts.map(a => a.act + (a.k ? ':' + a.k : '')), ['tab:pro', 'tab:col', 'tile:cart', 'hmenu']);
  assert.doesNotMatch(html, /scan/);
});

test('only Courses shows a number: the markers to buy', () => {
  assert.deepEqual([...html.matchAll(/data-r="(\w+)"/g)].map(m => m[1]), ['cartn']);
});

test('every button of the bar has a handler, and the choices of Accueil too', () => {
  for (const { act } of acts) assert.equal(typeof A.ACT[act], 'function', act);
  const choices = [...A.pjChoicesHTML().matchAll(/data-act="(\w+)"(?: data-k="(\w+)")?/g)].map(m => m[1] + (m[2] ? ':' + m[2] : ''));
  assert.deepEqual(choices, ['pjfind', 'pa', 'tab:col']);
  for (const act of ['pjfind', 'pa']) assert.equal(typeof A.ACT[act], 'function', act);
});

test('the bar is a labelled navigation', () => {
  assert.match(html, /^<nav class="bbar" aria-label="Barre du bas">/);
});

test('in English the bar speaks English', () => {
  const E = load({ language: 'en-US' });
  assert.deepEqual(names(E.bbarHTML()), ['Home', 'Markers', 'Shopping', 'Menu']);
});
