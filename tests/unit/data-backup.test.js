/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Backups: reading a backup file safely and summarising what it holds.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('parseBackup reads a backup file, a bare state, and refuses anything else', () => {
  const st = { s: { 'a:1': [2, 0, 0] } };
  assert.deepEqual(A.parseBackup(JSON.stringify({ app: 'feutres', v: 1, state: st })), st);
  assert.deepEqual(A.parseBackup(JSON.stringify(st)), st);
  for (const bad of ['', 'not json', '[]', '{}', '{"x":1}', '{"s":3}', 'null', '"text"']) assert.equal(A.parseBackup(bad), null, bad);
});

test('parseBackup drops keys that could reach the prototype', () => {
  const st = A.parseBackup('{"s":{"a:1":[1,0,0],"__proto__":{"polluted":1}},"constructor":{"x":1}}');
  assert.equal(({}).polluted, undefined);
  assert.deepEqual(Object.keys(st.s), ['a:1']);
  assert.equal(Object.prototype.hasOwnProperty.call(st, 'constructor'), false);
});

test('backupText writes the whole state with the application name and version', () => {
  A.set('S', A.norm({ s: { 'a:1': [1, 0, 0] } }));
  const o = JSON.parse(A.backupText());
  assert.equal(o.app, 'feutres');
  assert.equal(o.v, 1);
  assert.deepEqual(o.state.s, { 'a:1': [1, 0, 0] });
  assert.ok(!isNaN(Date.parse(o.at)));
  assert.deepEqual(A.parseBackup(A.backupText()).s, { 'a:1': [1, 0, 0] });
});

test('backupSummary counts reserve, out of stock, custom colours, sets, projects, favourites and notes', () => {
  const st = A.norm({
    s: { 'a:1': [2, 0, 0], 'a:2': [0, 1, 0], 'a:3': [1, 1, 0], 'a:4': [0, 0, 0] }, c: { 'a:1': 'FF0000' }, e: { u1: { p: 'p', n: 'x' } },
    j: { j1: { n: 'Mandala' }, j2: { z: 1 } }, m: { 'a:1': { f: 1 }, 'a:2': { n: 'une note' }, 'a:3': { f: 0, n: '' } }
  });
  const text = A.backupSummary(st);
  assert.equal(text, '2 en réserve · 2 épuisés · 1 couleur perso · 1 coffret modifié · 1 projet · 1 favori · 1 note');
  assert.match(text, /2 en réserve/);
  assert.match(text, /2 épuisés/);
  assert.match(text, /1 couleur perso/);
  assert.match(text, /1 coffret modifié/);
  assert.match(text, /1 projet/);
  assert.match(text, /1 favori/);
  assert.match(text, /1 note/);
});
