/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Photo reader on images that have nothing to read: flat pages, screens, tiny pictures, one lonely swatch.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const S = require('./synth');
const A = load();
test('a perfectly flat page (screenshot, PDF) gives its colour as paper and no swatch, without failing', () => {
  for (const c of [[255, 255, 255], [246, 244, 238], [128, 128, 128], [20, 20, 20]]) {
    const r = A.detectPalette(S.flat(300, 200, c));
    assert.deepEqual(r.swatches, []);
    assert.equal(r.W, 300);
  }
  assert.equal(A.detectPalette(S.flat(300, 200, [246, 244, 238])).paper, 'F6F4EE');
});

test('detPaper finds the paper even when no pixel is brighter than the others (flat page)', () => {
  const d = A.detDownsample(S.flat(300, 200, [246, 244, 238]), {}), p = A.detPaper(d);
  assert.ok(p && A.linHex(p[0], p[1], p[2]) === 'F6F4EE');
});

test('a tiny picture comes back empty', () => {
  const r = A.detectPalette(S.flat(10, 10, [255, 255, 255]));
  assert.deepEqual([r.swatches.length, r.paper, r.sample(0.5, 0.5)], [0, '', null]);
});

test('fewer than three swatches is not a palette', () => {
  const two = [{ x: 150, y: 120, r: 30, hex: '3F7FD9' }, { x: 330, y: 120, r: 30, hex: 'E8352B' }];
  assert.equal(A.detectPalette(S.photo({ w: 480, h: 240, paper: [246, 244, 238], sw: two })).swatches.length, 0);
  const three = two.concat([{ x: 240, y: 60, r: 30, hex: '4CAF50' }]);
  assert.equal(A.detectPalette(S.photo({ w: 480, h: 240, paper: [246, 244, 238], sw: three })).swatches.length, 3);
});

test('dust and specks much smaller than the swatches are ignored', () => {
  const sw = [{ x: 100, y: 100, r: 3, hex: '000000' }, { x: 200, y: 40, r: 4, hex: 'E8352B' },
    { x: 100, y: 150, r: 28, hex: '4CAF50' }, { x: 250, y: 150, r: 28, hex: '3F7FD9' }, { x: 400, y: 150, r: 28, hex: 'F4D03F' }];
  const r = A.detectPalette(S.photo({ w: 480, h: 240, paper: [246, 244, 238], sw }));
  assert.deepEqual(r.swatches.map(s => Math.round(s.x * 480 / 50) * 50), [100, 250, 400]);
});
