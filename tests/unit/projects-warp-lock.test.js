/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Straightening with A4 proportions: the zone fitted, a corner slid along the diagonal, the zone moved.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const W = 4000, H = 3000;                                              // a landscape photo, in pixels

/**
 * Width over height of a zone, in photo pixels, and whether it is a rectangle inside the photo.
 * @param {number[]} q - the zone in fractions
 * @returns {{r: number, ok: boolean}}
 */
function shape(q) {
  const rect = q[1] === q[3] && q[5] === q[7] && q[0] === q[6] && q[2] === q[4];
  const inside = q.every(v => v >= -1e-9 && v <= 1 + 1e-9);
  return { r: (q[2] - q[0]) * W / ((q[5] - q[1]) * H), ok: rect && inside };
}

test('the modes give the proportions of an A4 sheet, or nothing for free corners', () => {
  assert.equal(A.paWRatio('a4p'), 210 / 297);
  assert.equal(A.paWRatio('a4l'), 297 / 210);
  assert.equal(A.paWRatio('free'), 0);
  assert.equal(A.paWRatio(undefined), 0);
});

test('the whole photo gives the largest A4 zone, centred', () => {
  const q = A.paRectFit([0, 0, 1, 0, 1, 1, 0, 1], W, H, 210 / 297), s = shape(q);
  assert.ok(s.ok);
  assert.ok(Math.abs(s.r - 210 / 297) < 1e-9);
  assert.ok(Math.abs(q[1]) < 1e-9 && Math.abs(q[5] - 1) < 1e-9, 'full height');
  assert.ok(Math.abs(q[0] + q[2] - 1) < 1e-9, 'centred');
  const l = A.paRectFit([0, 0, 1, 0, 1, 1, 0, 1], W, H, 297 / 210);
  assert.ok(Math.abs(shape(l).r - 297 / 210) < 1e-9);
  assert.ok(Math.abs(l[5] - l[1] - (W / (297 / 210)) / H) < 1e-9, 'a landscape A4 zone is as wide as the photo here');
});

test('corners at an angle give the zone inside the box around them', () => {
  const q = A.paRectFit([0.2, 0.1, 0.7, 0.15, 0.75, 0.9, 0.15, 0.85], W, H, 210 / 297), s = shape(q);
  assert.ok(s.ok && Math.abs(s.r - 210 / 297) < 1e-9);
  assert.ok(q[0] >= 0.15 - 1e-9 && q[2] <= 0.75 + 1e-9 && q[1] >= 0.1 - 1e-9 && q[5] <= 0.9 + 1e-9);
});

test('a corner dragged slides along the diagonal: the opposite corner stays, the proportions are kept', () => {
  const q = A.paRectFit([0.3, 0.3, 0.6, 0.3, 0.6, 0.7, 0.3, 0.7], W, H, 210 / 297);
  for (const [i, x, y] of [[2, 0.9, 0.8], [2, 0.4, 0.95], [0, 0.05, 0.4], [1, 0.95, 0.02], [3, 0.1, 0.99]]) {
    const n = A.paRectDiag(q, i, x, y, W, H), j = (i + 2) % 4, s = shape(n);
    assert.ok(s.ok, 'still a rectangle inside the photo');
    assert.ok(Math.abs(s.r - 210 / 297) < 1e-9, 'same proportions');
    assert.ok(Math.abs(n[2 * j] - q[2 * j]) < 1e-12 && Math.abs(n[2 * j + 1] - q[2 * j + 1]) < 1e-12, 'opposite corner fixed');
  }
});

test('a corner cannot take the zone out of the photo, nor make it tiny or turn it over', () => {
  const q = A.paRectFit([0.3, 0.3, 0.6, 0.3, 0.6, 0.7, 0.3, 0.7], W, H, 210 / 297);
  const big = A.paRectDiag(q, 2, 1, 1, W, H);
  assert.ok(shape(big).ok);
  assert.ok(Math.abs(big[5] - 1) < 1e-9 || Math.abs(big[2] - 1) < 1e-9, 'stops on an edge of the photo');
  const small = A.paRectDiag(q, 2, 0, 0, W, H);
  assert.ok(shape(small).ok);
  assert.ok(small[2] > q[0] && small[5] > q[1], 'the dragged corner stays on its side');
  assert.ok((small[5] - small[1]) * H >= 0.08 * H - 1e-6 || (small[2] - small[0]) * W >= 0.08 * H - 1e-6);
});

test('a drag inside moves the whole zone, which stays inside the photo', () => {
  const q = A.paRectFit([0.3, 0.3, 0.6, 0.3, 0.6, 0.7, 0.3, 0.7], W, H, 210 / 297);
  const m = A.paRectMove(q, 0.1, -0.05);
  m.forEach((v, k) => assert.ok(Math.abs(v - q[k] - (k % 2 ? -0.05 : 0.1)) < 1e-12));
  const far = A.paRectMove(q, 5, 5);
  assert.ok(Math.abs(far[2] - 1) < 1e-12 && Math.abs(far[5] - 1) < 1e-12);
  assert.ok(Math.abs(shape(far).r - 210 / 297) < 1e-9);
});

test('choosing a mode fits the corners of the sheet; free corners are left as they are', () => {
  A.set('mysSrcSize', () => [W, H]);
  const p = { wmode: 'a4l', orig: {}, quad: [0.1, 0.1, 0.9, 0.1, 0.9, 0.9, 0.1, 0.9] };
  A.paWarpLock(p);
  assert.ok(Math.abs(shape(p.quad).r - 297 / 210) < 1e-9);
  const f = { wmode: 'free', orig: {}, quad: [0.1, 0.2, 0.8, 0.1, 0.9, 0.9, 0.2, 0.7] }, keep = f.quad.slice();
  A.paWarpLock(f);
  assert.deepEqual(f.quad, keep);
});
