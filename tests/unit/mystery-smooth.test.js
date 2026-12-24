/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Border noise: the vote filter on labels and the Gaussian smoothing of chains.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

test('vote: a rippled straight border becomes straight, a large shape stays, r < 1 changes nothing', () => {
  const w = 80, h = 60, lab = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) lab[y * w + x] = x < 40 + ((y % 4 < 2) ? 2 : -2) ? 1 : 2;
  }
  assert.strictEqual(m.mysVote(lab, w, h, 0), lab);
  const v = m.mysVote(lab, w, h, 3);
  const edge = (y) => { let x = 0; while (v[y * w + x] === 1) x++; return x; };
  const xs = Array.from({ length: 40 }, (_, i) => edge(i + 10));
  assert.ok(Math.max(...xs) - Math.min(...xs) <= 1, 'ripple of 4 px flattened: ' + xs.join(','));
  assert.strictEqual(v[30 * w + 10], 1);
  assert.strictEqual(v[30 * w + 70], 2);
});
test('gauss: ends stay, a straight chain stays straight, a noisy one gets calmer', () => {
  const n = 60, line = new Float32Array(2 * n), noisy = new Float32Array(2 * n);
  for (let i = 0; i < n; i++) {
    line[2 * i] = i; line[2 * i + 1] = 0.5 * i;
    noisy[2 * i] = i; noisy[2 * i + 1] = i % 2 ? 1 : -1;
  }
  const a = m.mysGauss(line, false, 3), b = m.mysGauss(noisy, false, 3);
  for (let i = 0; i < n; i++) assert.ok(Math.abs(a[2 * i + 1] - 0.5 * a[2 * i]) < 1e-3);
  assert.deepStrictEqual([b[0], b[1], b[2 * n - 2], b[2 * n - 1]], [0, -1, 59, 1]);
  for (let i = 10; i < 50; i++) assert.ok(Math.abs(b[2 * i + 1]) < 0.1);
  assert.strictEqual(m.mysGauss(line, false, 0.2), line);
});
test('gauss: a small loop keeps most of its size (sigma capped at a twelfth of its length)', () => {
  const n = 24, loop = new Float32Array(2 * n);
  for (let i = 0; i < n; i++) {
    loop[2 * i] = 10 + 4 * Math.cos((2 * Math.PI * i) / n);
    loop[2 * i + 1] = 10 + 4 * Math.sin((2 * Math.PI * i) / n);
  }
  const s = m.mysGauss(loop, true, 50);
  assert.ok(Math.hypot(s[0] - 10, s[1] - 10) > 3.4);
});
test('the whole run: shorter borders, every zone numbered, the page still valid', () => {
  const run = (o) => m.mysBuild(scene(160, 120, 4), collection(), Object.assign({ preset: 'precise' }, o));
  const a = run({ voteMm: 0, curveMm: 0 }), b = run({ voteMm: 0.8 });
  assert.ok(b.svg.length <= a.svg.length * 1.05);
  assert.strictEqual(b.stats.unnumbered, 0);
  assert.ok(b.svg.trim().endsWith('</svg>'));
  assert.strictEqual(m.mysOptions({}).voteMm, 0);
  assert.strictEqual(m.mysOptions({}).curveMm, 0.3);
});
