/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The bench's limits: a result outside them is reported, a scene's own limits replace the default ones, and the files are consistent.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { check, summarise } = require('../../tools/bench/score');
const { SCENES } = require('../../tools/bench/scenes');
const limits = require('../../tools/bench/thresholds.json');
const good = { name: 'x', recall: 1, fp: 0, de: 0.1, top3: 1, order: 1 };

test('a result inside every limit gives no complaint', () => {
  assert.deepEqual(check([good], { default: { recall: 0.97, fp: 0.25, de: 0.6, top3: 0.95, order: 1 } }), []);
});

test('a result outside a limit is reported, with the measure and the limit', () => {
  const out = check([Object.assign({}, good, { recall: 0.9, de: 0.9 })], { default: { recall: 0.97, de: 0.6 } });
  assert.equal(out.length, 2);
  assert.match(out[0], /^x: recall 0\.900 is under 0\.97$/);
  assert.match(out[1], /^x: de 0\.900 is over 0\.6$/);
});

test('the limits of a scene replace the default ones, the others stay', () => {
  const rows = [Object.assign({}, good, { name: 'hard', de: 1.5, fp: 1 })];
  assert.deepEqual(check(rows, { default: { de: 0.6, fp: 0.25 }, hard: { de: 2 } }), ['hard: fp 1.000 is over 0.25']);
});

test('a measure without a limit is not checked', () => {
  assert.deepEqual(check([Object.assign({}, good, { top3: 0 })], { default: { de: 0.6 } }), []);
});

test('summarise: recall and top 3 are shares of the swatches, false detections are per page', () => {
  const page = (found, fp, top3) => ({ total: 12, found, fp, errs: new Array(found).fill(1), top1: top3, top3, order: true });
  const s = summarise([page(12, 0, 12), page(6, 2, 6)]);
  assert.equal(s.recall, 18 / 24);
  assert.equal(s.fp, 1);
  assert.equal(s.top3, 1);
  assert.equal(s.order, 1);
});

test('every limit names a scene of the bench, and every scene has a name and a sentence', () => {
  const names = SCENES.map(s => s.name);
  assert.equal(new Set(names).size, names.length);
  for (const k of Object.keys(limits)) assert.ok(k === 'default' || names.includes(k), k);
  for (const s of SCENES) assert.ok(s.name && s.about.split(' ').length >= 3, s.name);
});
