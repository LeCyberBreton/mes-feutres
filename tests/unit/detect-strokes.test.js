/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Stroke reader on synthetic photos: strokes of felt-tip on white paper, in a column or a grid, under a coloured and uneven light.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const T = require('./synth-strokes');
const A = load();
const HEXES = ['E8352B', 'F28C28', 'F4D03F', '4CAF50', '1FB5B0', '3F7FD9', '8E5BD0', 'F08CB4', '8B5A33', '9A9A9A', '1B1B1B', 'B5651D'];
const PAPER = [246, 244, 238], COLUMN = T.layout(HEXES, 1, { x0: 240 });
const read = (extra, opt) => A.detectStrokes(T.strokes(Object.assign({ w: 480, h: 540, paper: PAPER, st: COLUMN }, extra)), opt || {});
const dE = (a, b) => A.dE00(A.hex2lab(a), A.hex2lab(b));
const errors = (r, hexes) => r.swatches.map((s, i) => dE(s.hex, (hexes || HEXES)[i]));

test('every stroke of a clean sheet is found, in order, with the colour of the ink', () => {
  const r = read();
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r)) < 1.5, 'worst ΔE ' + Math.max(...errors(r)));
  r.swatches.forEach((s, i) => assert.ok(Math.hypot(s.x * 480 - COLUMN[i].x, s.y * 540 - COLUMN[i].y) < 4, 'position of stroke ' + i));
  assert.equal(r.paper, 'F6F4EE');
  assert.ok(r.swatches[0].r * 480 > 40 && r.swatches[0].r * 480 <= 66, 'r is half the length of the stroke');
});

test('a coloured light and a shade across the sheet do not change the colours read', () => {
  const r = read({ cast: [1, 0.85, 0.62], shade: 0.4, noise: 2 });
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r)) < 3, 'worst ΔE ' + Math.max(...errors(r)));
  assert.ok(r.swatches.map((s, i) => dE(s.raw, HEXES[i])).reduce((a, b) => a + b) / 12 > 4, 'the raw colours do show the cast');
});

test('the streaks that a felt-tip leaves along a stroke do not change its colour', () => {
  const r = read({ streak: 0.3, noise: 2 });
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r)) < 4, 'worst ΔE ' + Math.max(...errors(r)));
});

test('strokes drawn in rows are read row by row, left to right, even drawn by hand', () => {
  const st = T.layout(HEXES, 3, { x0: 90, dx: 150, dy: 70, len: 110, jitter: 5 });
  const r = read({ st });
  assert.deepEqual(r.swatches.map(s => s.hex.length), Array(12).fill(6));
  assert.ok(Math.max(...errors(r)) < 1.5);
});

test('strokes drawn at an angle are found too', () => {
  const r = read({ st: T.layout(HEXES, 1, { x0: 240, ang: 0.4, len: 120 }) });
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r)) < 1.5);
});

test('printed lines, the table around the sheet and specks of dust are not strokes', () => {
  const dust = [{ x: 30, y: 100, len: 9, w: 9, ang: 0, hex: '333333' }, { x: 440, y: 300, len: 7, w: 7, ang: 0, hex: '553322' }, { x: 60, y: 500, len: 12, w: 6, ang: 1, hex: '222222' }];
  const r = read({ st: COLUMN.concat(dust), lines: 24, table: 14 }, { expect: 12 });
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r)) < 1.5);
});

test('a pale ink is found, and a blank sheet gives nothing', () => {
  const pale = ['FBE9A6', 'F7C6D0', 'C9E6F2'], st = T.layout(pale, 1, { x0: 240 });
  const r = read({ st });
  assert.equal(r.swatches.length, 3);
  assert.ok(Math.max(...errors(r, pale)) < 3, 'worst ΔE ' + Math.max(...errors(r, pale)));
  const blank = read({ st: [] });
  assert.equal(blank.swatches.length, 0);
  assert.equal(blank.paper.length, 6);
});
