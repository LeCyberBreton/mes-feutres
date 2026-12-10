/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The A4 page on this device: its last settings come back checked one by one, its tone too, and the
 * previous result is described in a few words.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
A.set('S', A.norm({}));
A.set('M', A.buildModel());

test('valid settings come back as they were, unknown or out-of-range ones are left out', () => {
  const ok = { orient: 'land', preset: 'ultra', colors: 50, cell: 6, mode: 'size', th: 400, stock: false, touch: true, more: true, sm: 'gel', bg: 'acrylic' };
  assert.deepEqual(A.paPrefGet(ok), ok);
  const bad = { orient: 'up', preset: 'fast', colors: 12, cell: 5, mode: 'big', th: 5000, stock: 'yes', more: 1, sm: 'x'.repeat(40), kinds: 'gel', junk: 1 };
  assert.deepEqual(A.paPrefGet(bad), {});
  for (const raw of [null, 'text', 7, []]) assert.deepEqual(A.paPrefGet(raw), {});
});

test('ranges come back only when this collection has them', () => {
  const have = A.pjKinds();
  assert.ok(have.length >= 1);
  assert.deepEqual(A.paPrefGet({ kinds: [have[0], 'nothing'] }).kinds, [have[0]]);
  assert.equal(A.paPrefGet({ kinds: ['nothing'] }).kinds, undefined);
});

test('an unknown tone falls back to medium beige; a colour of the tones gives its key back', () => {
  assert.equal(A.paToneKey('zz'), 'b2');
  assert.equal(A.paToneHex('g3'), '#3d3d3d');
  assert.equal(A.paToneOfHex('#B8A07E'), 'b1');
  assert.equal(A.paToneOfHex('#000000'), '');
});

test('a result kept aside is told by its fineness, colours and zones', () => {
  const s = { preset: 'fine', res: { stats: { colors: 20, zones: 1 } } };
  assert.equal(A.paSnapText(s), 'Fin · 20 couleurs · 1 zone');
  const p = { res: { stats: {} }, solSvg: 'x', kinds: ['gel'], preset: 'normal', th: 300, other: 1 };
  const snap = A.paSnap(p);
  assert.equal(snap.th, 300); assert.equal(snap.other, undefined);
  p.kinds.push('acrylic'); assert.deepEqual(snap.kinds, ['gel']);
});
