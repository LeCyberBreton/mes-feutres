/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Curve fitting tests: Douglas-Peucker, Bezier error bound, corners, closed loops.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { rng } = require('./mystery/scene');
const m = load();

/**
 * Points of a fitted curve, sampled finely.
 * @param {Float32Array} c curve [x0, y0, (c1x, c1y, c2x, c2y, x, y)...]
 * @returns {number[][]} sample points
 */
function sample(c) {
  const out = [];
  let x = c[0], y = c[1];
  for (let i = 2; i < c.length; i += 6) {
    const seg = Float64Array.from([x, y, c[i], c[i + 1], c[i + 2], c[i + 3], c[i + 4], c[i + 5]]);
    for (let k = 0; k <= 40; k++) out.push(m.mysBez(seg, 0, k / 40));
    x = c[i + 4];
    y = c[i + 5];
  }
  return out;
}

/**
 * Largest distance from the input points to the sampled curve.
 * @param {Float32Array} p input vertices
 * @param {number[][]} s curve samples
 * @returns {number} distance
 */
function worst(p, s) {
  let w = 0;
  for (let i = 0; i < p.length; i += 2) {
    w = Math.max(w, Math.min(...s.map((q) => Math.hypot(q[0] - p[i], q[1] - p[i + 1]))));
  }
  return w;
}

test('simplify keeps the ends, drops collinear points, keeps a real bend', () => {
  const line = Float32Array.from([0, 0, 1, 0, 2, 0, 3, 0, 4, 0]);
  assert.deepStrictEqual(m.mysSimplify(line, false, 0.1), [0, 4]);
  const bend = Float32Array.from([0, 0, 1, 0, 2, 0, 3, 1, 4, 2, 5, 3]);
  assert.deepStrictEqual(m.mysSimplify(bend, false, 0.1), [0, 2, 5]);
});

test('open chain fit stays within the tolerance of a noisy arc and keeps its ends', () => {
  const r = rng(4), n = 150, p = new Float32Array(2 * n);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2.5;
    p[2 * i] = 40 * Math.cos(a) + (r() - 0.5) * 0.4;
    p[2 * i + 1] = 40 * Math.sin(a) + (r() - 0.5) * 0.4;
  }
  const c = m.mysFitChain(p, false, 0.5);
  assert.deepStrictEqual([c[0], c[1]], [p[0], p[1]]);
  assert.deepStrictEqual([c[c.length - 2], c[c.length - 1]], [p[2 * n - 2], p[2 * n - 1]]);
  assert.ok(worst(p, sample(c)) <= 0.5 + 0.05, 'error ' + worst(p, sample(c)));
  assert.ok((c.length - 2) / 6 < 20, 'too many segments: ' + (c.length - 2) / 6);
});

test('closed loop fit returns to its start, even for a tiny loop', () => {
  for (const n of [4, 12, 90]) {
    const p = new Float32Array(2 * n);
    for (let i = 0; i < n; i++) { p[2 * i] = 5 * Math.cos((2 * Math.PI * i) / n); p[2 * i + 1] = 5 * Math.sin((2 * Math.PI * i) / n); }
    const c = m.mysFitChain(p, true, 0.4);
    assert.ok(Math.hypot(c[0] - c[c.length - 2], c[1] - c[c.length - 1]) < 1e-5, 'loop ' + n + ' not closed');
    assert.ok((c.length - 2) / 6 >= 4, 'loop ' + n + ' collapsed');
  }
});

test('sharp corners do not overshoot', () => {
  const pts = [];
  for (let i = 0; i < 20; i++) pts.push(i, 0);
  for (let i = 0; i < 20; i++) pts.push(20, i);
  for (let i = 0; i < 20; i++) pts.push(20 - i, 20);
  for (let i = 0; i < 20; i++) pts.push(0, 20 - i);
  const c = m.mysFitChain(Float32Array.from(pts), true, 0.3), s = sample(c);
  const xs = s.map((q) => q[0]), ys = s.map((q) => q[1]);
  assert.ok(Math.min(...xs) > -0.3 && Math.max(...xs) < 20.3 && Math.min(...ys) > -0.3 && Math.max(...ys) < 20.3);
  for (const k of [[0, 0], [20, 0], [20, 20], [0, 20]]) {
    assert.ok(Math.min(...s.map((q) => Math.hypot(q[0] - k[0], q[1] - k[1]))) < 0.5, 'corner ' + k + ' lost');
  }
});
