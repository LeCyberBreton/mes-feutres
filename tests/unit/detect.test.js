/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Photo reader on synthetic photos: swatches found, colours read, coloured and uneven light, manual reading.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const S = require('./synth');
const A = load();
const HEXES = ['E8352B', 'F28C28', 'F4D03F', '4CAF50', '1FB5B0', '3F7FD9', '8E5BD0', 'F08CB4', '8B5A33', '9A9A9A', '1B1B1B', 'B5651D'];
const SW = S.grid(HEXES, 6), PAPER = [246, 244, 238];
const scan = (extra, opt) => A.detectPalette(S.photo(Object.assign({ w: 480, h: 240, paper: PAPER, sw: SW }, extra)), opt || {});
const dE = (a, b) => A.dE00(A.hex2lab(a), A.hex2lab(b));
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const errors = (r, key) => r.swatches.map((s, i) => dE(s[key], HEXES[i]));

test('every swatch of a clean page is found, in reading order, with the colour that was printed', () => {
  const r = scan();
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r, 'hex')) < 1, 'worst ΔE ' + Math.max(...errors(r, 'hex')));
  r.swatches.forEach((s, i) => assert.ok(Math.hypot(s.x * 480 - SW[i].x, s.y * 240 - SW[i].y) < 3, 'position of swatch ' + i));
  assert.equal(A.hexHsl(r.paper).length, 3);
  assert.equal(r.paper, 'F6F4EE');
});

test('positions are fractions of the photo and the radius a fraction of its width', () => {
  const r = scan();
  for (const s of r.swatches) assert.ok(s.x > 0 && s.x < 1 && s.y > 0 && s.y < 1 && s.r > 0.02 && s.r < 0.06);
  assert.ok(r.swatches[0].r * 480 > 22 * 0.7 && r.swatches[0].r * 480 <= 22, 'the radius is the inner part, away from the edge');
});

test('a coloured light does not change the colours read (automatic white balance by the paper)', () => {
  for (const cast of [[1, 0.85, 0.62], [0.7, 0.9, 1]]) {
    const r = scan({ cast });
    assert.equal(r.swatches.length, 12);
    assert.ok(mean(errors(r, 'hex')) < 1, 'corrected ΔE ' + mean(errors(r, 'hex')));
    assert.ok(mean(errors(r, 'raw')) > 4, 'the raw colours do show the cast: ' + mean(errors(r, 'raw')));
    assert.ok(dE(r.paper, 'F6F4EE') > 4, 'the paper colour reported is the one the camera saw');
  }
});

test('a light that falls off across the page is compensated', () => {
  const r = scan({ shade: 0.45 });
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r, 'hex')) < 1);
  assert.ok(mean(errors(r, 'raw')) > 4);
});

test('a little camera noise and an uneven coloured light are tolerated together', () => {
  const r = scan({ cast: [1, 0.85, 0.62], shade: 0.4, noise: 2 });
  assert.equal(r.swatches.length, 12);
  assert.ok(Math.max(...errors(r, 'hex')) < 3);
});

test('the manual reader gives the colour under a point, corrected and raw', () => {
  const r = scan({ cast: [1, 0.85, 0.62] }), s = r.swatches[2];
  const hit = r.sample(s.x, s.y), onPaper = r.sample(0.5, 0.97, 0.02);
  assert.ok(dE(hit.hex, HEXES[2]) < 1);
  assert.ok(dE(hit.raw, HEXES[2]) > 4);
  assert.ok(dE(onPaper.hex, 'FFFFFF') < 1.5, 'the paper itself reads as white: ' + onPaper.hex);
  assert.equal(r.sample(2, 2, 0.01), null);
});

test('a smaller working size still finds the swatches', () => {
  assert.equal(scan({}, { max: 240 }).swatches.length, 12);
});
