/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Filling the small holes of ink shapes (the number printed in a swatch) without filling frames, letters or open shapes.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const W = 60, H = 40, d = { W, H, N: W * H };

/** A mask drawn from rectangles [x0, y0, x1, y1, value], later ones over earlier ones. */
const mask = rects => {
  const m = new Uint8Array(W * H);
  for (const [x0, y0, x1, y1, v] of rects) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m[y * W + x] = v;
  return m;
};
const count = m => m.reduce((n, v) => n + v, 0);

test('a small hole inside a solid shape is filled', () => {
  const ink = mask([[10, 10, 29, 29, 1], [18, 18, 21, 21, 0]]);
  assert.equal(count(ink), 400 - 16);
  assert.equal(count(A.detFillHoles(ink, d)), 400);
});

test('the mask given is not modified', () => {
  const ink = mask([[10, 10, 29, 29, 1], [18, 18, 21, 21, 0]]);
  A.detFillHoles(ink, d);
  assert.equal(count(ink), 400 - 16);
});

test('the inside of a thin frame stays empty: the hole is larger than the line around it', () => {
  const ink = mask([[5, 5, 54, 34, 1], [7, 7, 52, 32, 0]]);
  assert.equal(count(A.detFillHoles(ink, d)), count(ink));
});

test('a gap that reaches the border of the picture is not a hole', () => {
  const ink = mask([[0, 0, 29, 29, 1], [0, 10, 5, 19, 0]]);
  assert.equal(count(A.detFillHoles(ink, d)), count(ink));
});

test('an open shape (a "C") is left alone', () => {
  const ink = mask([[10, 10, 29, 29, 1], [14, 14, 25, 25, 0], [24, 18, 29, 21, 0]]);
  assert.equal(count(A.detFillHoles(ink, d)), count(ink));
});

test('every swatch with a hole is filled, each by the shape around it', () => {
  const ink = mask([[3, 3, 22, 22, 1], [10, 10, 14, 14, 0], [30, 3, 49, 22, 1], [37, 10, 41, 14, 0]]);
  assert.equal(count(A.detFillHoles(ink, d)), 800);
});

test('a hole bigger than 2 % of the picture stays empty: a page lying on a table is not a hole of the table', () => {
  const ink = mask([[2, 2, 57, 37, 1], [10, 8, 49, 29, 0]]);
  assert.equal(count(A.detFillHoles(ink, d)), count(ink));
});
