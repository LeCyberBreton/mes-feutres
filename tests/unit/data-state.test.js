/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The saving flow: how a change reaches the state, the queue of pending changes and the undo.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');

/** A fresh application whose drawing functions are replaced by recorders. */
function app() {
  const A = load({ standalone: true }), calls = { toast: [], render: 0, timers: [] };
  A.set('renderAll', () => { calls.render++; });
  A.set('renderStatus', () => {});
  A.set('toast', (msg, undo) => { calls.toast.push({ msg, undo }); });
  A.set('schedule', ms => { calls.timers.push(ms); });
  A.set('S', A.norm({}));
  A.set('pending', {});
  A.set('M', A.buildModel());
  return { A, calls };
}

test('change updates the state, queues the patch, schedules the save and redraws', () => {
  const { A, calls } = app();
  A.change({ s: { 'a:1': [2, 0, 0] } });
  A.change({ s: { 'a:2': [1, 0, 0] }, c: { 'a:1': 'FF0000' } });
  assert.deepEqual(A.S.s, { 'a:1': [2, 0, 0], 'a:2': [1, 0, 0] });
  assert.deepEqual(A.pending, { s: { 'a:1': [2, 0, 0], 'a:2': [1, 0, 0] }, c: { 'a:1': 'FF0000' } });
  assert.equal(A.hasPending(), true);
  assert.deepEqual(calls.timers, [450, 450]);
  assert.equal(calls.render, 2);
});

test('changeU also shows a message with an undo that puts everything back', () => {
  const { A, calls } = app();
  A.change({ s: { 'a:1': [2, 0, 0] } });
  A.changeU({ s: { 'a:1': [5, 1, 0] }, k: { cu: '$' } }, 'Fait');
  assert.deepEqual(A.S.s['a:1'], [5, 1, 0]);
  assert.equal(calls.toast.length, 1);
  assert.equal(calls.toast[0].msg, 'Fait');
  calls.toast[0].undo();
  assert.deepEqual(A.S.s['a:1'], [2, 0, 0]);
  assert.equal(A.S.k.cu, '');
  assert.equal(calls.toast[1].msg, 'Annulé');
});

test('viewFrom shows the saved state plus what is being saved plus what is waiting', () => {
  const { A } = app();
  A.set('inflight', { s: { 'a:1': [3, 0, 0] } });
  A.set('pending', { s: { 'a:2': [1, 0, 0] } });
  const v = A.viewFrom({ s: { 'a:1': [1, 0, 0], 'a:3': [9, 0, 0] } });
  assert.deepEqual(v.s, { 'a:1': [3, 0, 0], 'a:3': [9, 0, 0], 'a:2': [1, 0, 0] });
  assert.equal(A.viewFrom(null).v, 1);
});

test('a stock change that clears the markers also resets the quantity to buy', () => {
  const { A } = app();
  A.set('S', A.norm({ k: { q: { 'a:1': 4 } } }));
  assert.deepEqual(A.stockPart('a:1', 2, 0, 0).k, { q: { 'a:1': 0 } });
  assert.equal(A.stockPart('a:1', 2, 1, 0).k, undefined);
  A.setStock('a:1', 2, 0, 0);
  assert.deepEqual([A.S.s['a:1'], A.S.k.q['a:1']], [[2, 0, 0], 0]);
});

test('status texts: one per state of the saving, in the language of the page', () => {
  const { A } = app();
  for (const [code, text] of [['load', 'Chargement…'], ['saving', 'Enregistrement…'], ['local', '✓ Enregistré sur ce téléphone'], ['saved', '✓ Enregistré dans ton compte']]) {
    A.setStatus(code);
    assert.equal(A.statusText(), text, code);
  }
  A.setStatus('error', 'espace plein');
  assert.equal(A.statusText(), 'Non enregistré (espace plein)');
  assert.equal(load({ language: 'en-US' }).T('Non enregistré'), 'Not saved');
});

test('favourites and notes are patches on m; a note is capped at 500 characters and trimmed', () => {
  const { A } = app();
  A.setFav('a:1', true);
  A.noteSave('a:1', 'x'.repeat(600));
  assert.equal(A.S.m['a:1'].f, 1);
  assert.equal(A.S.m['a:1'].n.length, 500);
  A.noteSave('a:2', '  ma note  ');
  assert.equal(A.S.m['a:2'].n, 'ma note');
  A.set('pending', {});
  A.noteSave('a:2', 'ma note');
  assert.equal(A.hasPending(), false);
  A.setFav('a:1', false);
  assert.equal(A.S.m['a:1'].f, 0);
});
