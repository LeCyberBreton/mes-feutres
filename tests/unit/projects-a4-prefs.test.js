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
  assert.deepEqual(A.paPrefGet({ preset: 'fine' }), {}, '« Fin » left in 2.45');
  assert.deepEqual(A.paPrefGet({ preset: 'face', colors: 99 }), { preset: 'face', colors: 99 });
  for (const raw of [null, 'text', 7, []]) assert.deepEqual(A.paPrefGet(raw), {});
});

test('ranges come back only when this collection has them', () => {
  const have = A.pjKinds();
  assert.ok(have.length >= 1);
  assert.deepEqual(A.paPrefGet({ duo: 1, kinds: [have[0], 'nothing'] }).kinds, [have[0]]);
  assert.equal(A.paPrefGet({ kinds: ['nothing'] }).kinds, undefined);
});

test('gel or acrylic alone becomes both: at the start, and once for the settings kept before 2.46', () => {
  const both = ['acrylic', 'gel'], get = (o) => A.paPrefGet(o).kinds;
  assert.deepEqual(A.paStartKinds(), both);
  assert.deepEqual(get({ kinds: ['gel'] }), both);
  assert.deepEqual(get({ kinds: ['gel'], duo: 1 }), ['gel'], 'a choice made since is kept');
  assert.deepEqual(get({ kinds: ['gel'], mode: 'size' }), ['gel'], 'by size: not switched on by surprise');
  assert.deepEqual(get({ kinds: ['alcohol'] }), ['alcohol']);
  assert.deepEqual(get({ kinds: ['alcohol', 'gel'] }), ['alcohol', 'gel']);
});

test('an unknown tone falls back to medium beige; a colour of the tones gives its key back', () => {
  assert.equal(A.paToneKey('zz'), 'b2');
  assert.equal(A.paToneHex('g3'), '#3d3d3d');
  assert.equal(A.paToneOfHex('#B8A07E'), 'b1');
  assert.equal(A.paToneOfHex('#000000'), '');
});

test('a result kept aside is told by its fineness, colours and zones', () => {
  const s = { preset: 'precise', res: { stats: { colors: 20, zones: 1 } } };
  assert.equal(A.paSnapText(s), 'Précis · 20 couleurs · 1 zone');
  const p = { res: { stats: {} }, solSvg: 'x', kinds: ['gel'], preset: 'normal', th: 300, other: 1 };
  const snap = A.paSnap(p);
  assert.equal(snap.th, 300); assert.equal(snap.other, undefined);
  p.kinds.push('acrylic'); assert.deepEqual(snap.kinds, ['gel']);
});
