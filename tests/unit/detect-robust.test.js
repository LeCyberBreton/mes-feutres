/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Photo reader on hard photos: a grainy photo in a dim, coloured light, and a small page lying on a table.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const S = require('./synth');
const A = load();
const HEXES = ['E8352B', 'F28C28', 'F4D03F', '4CAF50', '1FB5B0', '3F7FD9', '8E5BD0', 'F08CB4', '8B5A33', '9A9A9A', '1B1B1B', 'B5651D'];
const W = 600, H = 400, PAPER = [246, 244, 238];
const dE = (a, b) => A.dE00(A.hex2lab(a), A.hex2lab(b));
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;

/** A photo of the swatches in the middle of a table: the page is inset by `m` pixels on every side and the rest of the picture is the table. */
function onTable(extra, m, table) {
  const sw = S.grid(HEXES, 6, { x0: m + 50, y0: m + 50, dx: 62, dy: 70, r: 20 }), p = S.photo(Object.assign({ w: W, h: H, paper: PAPER, sw }, extra));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (x < m || y < m || x >= W - m || y >= H - m) table.forEach((v, c) => { p.data[(y * W + x) * 4 + c] = v; });
  return p;
}
const read = p => A.detectPalette(p, { max: 1000 });
const wrong = r => r.swatches.map((s, i) => dE(s.hex, HEXES[i]));

test('a page that covers a third of the picture, on a dark table, is read', () => {
  const r = read(onTable({}, 110, [70, 50, 35]));
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...wrong(r)) < 1.5, 'worst ΔE ' + Math.max(...wrong(r)));
});

test('the same on a pale table, almost the colour of the paper', () => {
  const r = read(onTable({}, 100, [214, 188, 150]));
  assert.equal(r.swatches.length, 12);
});

test('a very grainy photo in a dim yellow light is read', () => {
  const r = read(S.photo({ w: W, h: H, paper: [160, 150, 130], sw: S.grid(HEXES, 6, { x0: 60, y0: 80, dx: 90, dy: 110, r: 28 }), cast: [1, 0.8, 0.55], shade: 0.5, noise: 14, seed: 4 }));
  assert.equal(r.swatches.length, 12);
  assert.ok(mean(wrong(r)) < 3, 'mean ΔE ' + mean(wrong(r)));
});

test('the noise of a clean photo reads as zero, so its thresholds stay as they were', () => {
  const clean = S.photo({ w: W, h: H, paper: PAPER, sw: S.grid(HEXES, 6, { x0: 60, y0: 80, dx: 90, dy: 110, r: 28 }) });
  const d = A.detDownsample(clean, { max: 1000 }), p0 = A.detPaper(d), mask = A.detPaperMask(d, p0), n = A.detRemoveLighting(d, p0, mask);
  const lab = (a, k) => Float32Array.from({ length: d.N }, (v, i) => A.lin2lab(Math.min(1.4, n.R[i]), Math.min(1.4, n.G[i]), Math.min(1.4, n.B[i]))[k]);
  const p = [0, 1, 2].map(k => A.detBlur(lab(n, k), d)), nz = A.detNoise(p, d, mask, [100, 0, 0]);
  assert.ok(nz.step < 0.3 && nz.dist < 1, 'step ' + nz.step + ', distance ' + nz.dist);
});

test('too little paper to measure the noise: the answer is zero, not a guess', () => {
  const d = { W: 20, H: 20, N: 400 }, z = new Float32Array(400), mask = new Uint8Array(400).fill(1);
  assert.deepEqual(A.detNoise([z, z, z], d, mask, [100, 0, 0]), { step: 0, dist: 0 });
});
