/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file How sure a proposal is: second choice, hesitation between two markers that differ, and the words for the distance.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const cand = (key, color, d) => ({ m: { key, color }, d });
const RED = 'E8352B', NEAR = 'EC4A2C', TWIN = 'E0443A';        // NEAR is 4.5 from RED, TWIN 2.7: nobody tells TWIN and RED apart

test('the second choice is the next marker you still have; with nothing else the proposal is sure', () => {
  const use = cand('a', RED, 2);
  assert.equal(A.pjConfidence(use, [use], false).conf, 'sure');
  assert.equal(A.pjConfidence(use, [use], false).alt, null);
  const r = A.pjConfidence(use, [use, cand('b', NEAR, 5), cand('c', TWIN, 6)], false);
  assert.equal(r.alt.m.key, 'b');
  assert.ok(Math.abs(r.gap - 3) < 1e-9);
});

test('two markers that differ and are nearly as close to the colour are a hesitation', () => {
  const use = cand('a', RED, 2), r = A.pjConfidence(use, [use, cand('b', NEAR, 3.2)], false);
  assert.ok(r.sep > 3);
  assert.equal(r.conf, 'close');
});

test('a second marker clearly farther away is not a hesitation', () => {
  const use = cand('a', RED, 2), r = A.pjConfidence(use, [use, cand('b', NEAR, 4)], false);
  assert.equal(r.conf, 'sure');
});

test('two markers that nobody tells apart are interchangeable: no need to choose', () => {
  const use = cand('a', RED, 2), r = A.pjConfidence(use, [use, cand('b', TWIN, 2.2)], false);
  assert.ok(r.sep <= 3);
  assert.equal(r.conf, 'sure');
});

test('an exact colour is held to a finer scale than a photographed one', () => {
  const use = cand('a', RED, 2), ok = [use, cand('b', NEAR, 3)];
  assert.equal(A.pjConfidence(use, ok, false).conf, 'close');
  assert.equal(A.pjConfidence(use, ok, true).conf, 'sure');
  assert.equal(A.pjConfidence(use, [use, cand('b', NEAR, 2.5)], true).conf, 'close');
});

test('the same marker is never its own second choice, and a nearer one is not a second choice', () => {
  const use = cand('a', RED, 2);
  assert.equal(A.pjConfidence(use, [cand('a', RED, 2), cand('a', RED, 2)], false).alt, null);
  assert.equal(A.pjConfidence(use, [cand('b', NEAR, 1), use], false).alt, null);
});

test('the words for a distance: generous for a photo, the usual scale for an exact colour', () => {
  assert.deepEqual([4, 7, 12, 20].map(d => A.photoWord(d, false)), ['Très proche', 'Proche', 'À peu près', 'Différent']);
  assert.deepEqual([2, 5, 8, 14, 20].map(d => A.photoWord(d, true)), ['Quasi identique', 'Très proche', 'Proche', 'À peu près', 'Différent']);
});
