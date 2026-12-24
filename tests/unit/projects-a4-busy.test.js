/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère »: the calculation step names what each stage does; the levels of detail.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('every stage of the calculation has a short name, shown under « étape n sur 10 »', () => {
  const names = A.mysStages().map((_, i) => A.paStageName(i + 1, {}));
  assert.equal(names.length, 10);
  assert.ok(names.every(t => t && t.length <= 25), 'a stage has no name or a long one');
  assert.equal(new Set(names).size, names.length);
  assert.equal(A.paStageName(99, {}), '');
  assert.equal(A.paStageName(1, { preset: 'face' }), 'Repérage des visages');
  const html = A.paBusyHTML({ n: 3, of: 10 });
  assert.ok(html.includes('3') && html.includes(A.paStageName(3, {})));
});

test('the levels of detail: no more « Rapide », « Ultra » after « Précis », each with its tip', () => {
  assert.notEqual(A.paTip('ultra'), A.paTip('precise'));
  assert.equal(A.paTip('normal'), A.paTip('fast'));
  const o = A.paOptions({ preset: 'ultra', orient: 'auto', colors: 99, cell: 0 });
  assert.equal(o.preset, 'ultra');
  assert.equal(o.colors, 97);
});
