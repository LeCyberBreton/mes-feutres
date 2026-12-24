/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Light lines kept as white zones, texture left alone, corners kept sharp.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { collection } = require('./mystery/scene');
const m = load();

/**
 * A 200 x 160 picture: a dark board crossed by thin light "frets" every 25 px, a woven patch on
 * the right, a brown background.
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function board() {
  const w = 200, h = 160, rgb = new Uint8ClampedArray(w * h * 3);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let c = [150, 110, 70];
      if (x >= 40 && x < 100) c = y % 25 < 1 ? [215, 215, 210] : [30, 32, 40];
      if (x >= 130 && x < 190 && y >= 30 && y < 130) {
        c = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? [225, 215, 180] : [90, 80, 60];
      }
      rgb.set(c, (y * w + x) * 3);
    }
  }
  return { w, h, rgb };
}
const opts = { preset: 'precise', pxPerMm: 5, colors: 6, minColors: 3, paperNote: 'leave white' };

test('light mask: the frets are found, the weave and the plain areas are not', () => {
  const g = board(), o = m.mysOptions(opts), lm = m.mysLightMask(g, o, 0.2), at = (x, y) => lm[y * 200 + x];
  assert.ok(at(70, 50) && at(60, 100), 'frets');
  assert.ok(!at(70, 60) && !at(20, 80), 'board and background');
  let weave = 0;
  for (let y = 40; y < 120; y++) for (let x = 140; x < 180; x++) weave += lm[y * 200 + x];
  assert.strictEqual(weave, 0, 'weave');
});
test('the frets become white "paper" zones without a number, the cells between keep theirs', () => {
  // this 200 px picture fills a page at 1.25 mm per pixel: the line options are scaled to match
  const big = { lineMm: 5, lineLenMm: 19, minAreaMm2: 12, minWidthMm: 3, digitMm: 6, digitMinMm: 4 };
  const r = m.mysBuild(board(), collection(), Object.assign({}, opts, big));
  const k = r.palette.findIndex((c) => c.id === 'paper');
  assert.ok(k >= 0, 'paper in the palette');
  assert.strictEqual(r.draw.rows[k].note, k + 1 + ' = leave white');
  assert.strictEqual(r.stats.unnumbered, 0);
  assert.ok(r.stats.zones >= 8, 'board cells cut by the frets: ' + r.stats.zones);
});
test('extent filter: a long line stays, a compact speck goes', () => {
  const w = 40, h = 20, a = new Uint8Array(w * h);
  for (let x = 5; x < 30; x++) a[5 * w + x] = 1;
  for (let y = 12; y < 15; y++) for (let x = 5; x < 8; x++) a[y * w + x] = 1;
  const k = m.mysKeepLong(a, w, h, 10);
  assert.strictEqual(k[5 * w + 10], 1);
  assert.strictEqual(k[13 * w + 6], 0);
});
test('corners: a square is cut at its four corners, a circle is not cut', () => {
  const sq = [];
  for (let i = 0; i < 20; i++) sq.push(i, 0);
  for (let i = 0; i < 20; i++) sq.push(20, i);
  for (let i = 20; i > 0; i--) sq.push(i, 20);
  for (let i = 20; i > 0; i--) sq.push(0, i);
  const c = m.mysCorners(Float32Array.from(sq), true, 3, 60);
  assert.strictEqual(c.length, 4);
  assert.strictEqual(m.mysCutCorners({ pts: Float32Array.from(sq), closed: true }, 3, 60).length, 4);
  const ci = [];
  for (let i = 0; i < 80; i++) ci.push(20 + 15 * Math.cos(i / 80 * 2 * Math.PI), 20 + 15 * Math.sin(i / 80 * 2 * Math.PI));
  assert.strictEqual(m.mysCorners(Float32Array.from(ci), true, 3, 60).length, 0);
});
