/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Grid stage tests: bilateral smoothing, majority filter, zones, distance transform, poles.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { rng } = require('./mystery/scene');
const m = load();

test('bilateral smoothing keeps flat areas and sharp edges, and reduces noise', () => {
  const w = 40, h = 20, r = rng(2), rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    const v = (i % w < 20 ? 40 : 200) + (r() - 0.5) * 12;
    rgb.set([v, v, v], i * 3);
  }
  const out = m.mysSmooth({ w, h, rgb }, 1, 30).rgb, at = (a, x, y) => a[(y * w + x) * 3];
  assert.ok(Math.abs(at(out, 10, 10) - 40) < 5 && Math.abs(at(out, 30, 10) - 200) < 5);
  assert.ok(at(out, 21, 10) - at(out, 18, 10) > 140, 'edge was blurred');
  const dev = (a) => { let s = 0; for (let x = 3; x < 17; x++) s += Math.abs(at(a, x, 10) - 40); return s; };
  assert.ok(dev(out) < dev(rgb) * 0.7, 'noise not reduced');
});

test('majority filter removes isolated pixels and 1 px lines, keeps blocks, keeps the input', () => {
  const w = 12, h = 12, lab = new Uint8Array(w * h);
  lab[5 * w + 5] = 1;
  for (let y = 0; y < h; y++) lab[y * w + 9] = 2;
  const copy = Uint8Array.from(lab), out = m.mysMode(lab, w, h, 1);
  assert.deepStrictEqual(Array.from(lab), Array.from(copy));
  assert.strictEqual(out[5 * w + 5], 0);
  assert.ok(out.every((v) => v === 0), 'line not removed');
  const blocks = new Uint8Array(w * h).map((_, i) => (i % w < 6 ? 3 : 4));
  assert.deepStrictEqual(Array.from(m.mysMode(blocks, w, h, 2)), Array.from(blocks));
});

test('zones use 4-connectivity and report area and label', () => {
  const lab = Uint8Array.from([0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1]), z = m.mysFlood(lab, 4, 3);
  assert.strictEqual(z.Z, 4);
  assert.deepStrictEqual(Array.from(z.area).sort((a, b) => a - b), [1, 1, 4, 6]);
  assert.strictEqual(m.mysFlood(Uint8Array.from([1, 0, 0, 1]), 2, 2).Z, 4, 'diagonals must not join');
  assert.strictEqual(m.mysFlood(new Uint8Array(30), 6, 5).Z, 1);
});

test('distance map equals brute force distance to the nearest border pixel', () => {
  const w = 17, h = 13, r = rng(5), lab = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) lab[i] = r() < 0.5 ? 0 : 1;
  const z = m.mysFlood(lab, w, h), d = m.mysDist(z.zid, w, h), seeds = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x, c = z.zid[i];
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1 || z.zid[i - 1] !== c || z.zid[i + 1] !== c ||
        z.zid[i - w] !== c || z.zid[i + w] !== c) seeds.push([x, y]);
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const best = Math.min(...seeds.map((s) => Math.hypot(s[0] - x, s[1] - y)));
      assert.ok(Math.abs(d[y * w + x] - best) < 1e-4, x + ',' + y);
    }
  }
});

test('pole of a rectangle is its centre and its radius is half the short side', () => {
  const w = 31, h = 21, lab = new Uint8Array(w * h).fill(0);
  for (let y = 4; y < 17; y++) for (let x = 4; x < 27; x++) lab[y * w + x] = 1;
  const z = m.mysFlood(lab, w, h), pk = m.mysPeaks(z.zid, m.mysDist(z.zid, w, h), z.Z, w, h);
  const inner = z.zid[10 * w + 15], p = pk.at[inner];
  assert.ok(Math.abs((p % w) - 15) <= 2 && Math.abs(Math.floor(p / w) - 10) <= 1);
  assert.ok(Math.abs(pk.r[inner] - 6.5) < 1, 'radius ' + pk.r[inner]);
});
test('blur: 0 keeps the grid, a fine stripe texture fades, a flat colour stays flat', () => {
  const w = 40, h = 20, rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0; i < w * h; i++) rgb.fill(i % 2 ? 200 : 60, i * 3, i * 3 + 3);
  const g = { w, h, rgb };
  assert.strictEqual(m.mysBlur(g, 0), g);
  const b = m.mysBlur(g, 1.5).rgb, mid = (10 * w + 20) * 3;
  assert.ok(Math.abs(b[mid] - 130) < 8 && Math.abs(b[mid + 3] - 130) < 8, 'stripes averaged');
  const flat = m.mysBlur({ w, h, rgb: new Uint8ClampedArray(w * h * 3).fill(77) }, 2).rgb;
  assert.ok(flat.every((v) => v === 77));
  assert.strictEqual(m.mysOptions({ preset: 'precise' }).blurMm, 0.6);
  assert.strictEqual(m.mysOptions({}).blurMm, 0);
});
test('detex: a balanced weave is blurred, thin lines on a plain board stay sharp', () => {
  const w = 60, h = 40, rgb = new Uint8ClampedArray(w * h * 3);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const weave = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? 220 : 60;
      const v = x < 30 ? weave : (x % 8 === 0 ? 220 : 40);
      rgb.fill(v, (y * w + x) * 3, (y * w + x) * 3 + 3);
    }
  }
  const d = m.mysDetex({ w, h, rgb }, 1.5, 4).rgb, at = (x, y) => d[(y * w + x) * 3];
  assert.ok(Math.abs(at(12, 20) - at(13, 20)) < 30, 'weave averaged');
  assert.ok(at(48, 20) > 180 && at(45, 20) < 70, 'string and board kept');
  assert.strictEqual(m.mysDetex({ w, h, rgb }, 0, 4).rgb, rgb);
});
