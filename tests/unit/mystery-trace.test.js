/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Tracing tests: every shared border once, nothing on the frame, pinned ends, Taubin.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { rng } = require('./mystery/scene');
const m = load();

/**
 * Zone ids and chains of a label map.
 * @param {number[]} cells labels, row by row
 * @param {number} w width
 * @returns {Object} {masks, chains, h}
 */
function trace(cells, w) {
  const h = cells.length / w, z = m.mysFlood(Uint8Array.from(cells), w, h);
  const masks = m.mysMasks(z.zid, w, h);
  const active = masks.e.reduce((s, v) => s + (v ? 1 : 0), 0);
  return { masks, active, h, chains: m.mysChains(masks) };
}

/**
 * Number of lattice edges walked by a chain.
 * @param {{pts: Float32Array, closed: boolean}} c chain
 * @returns {number} edges
 */
const edges = (c) => c.pts.length / 2 - (c.closed ? 0 : 1);

test('a vertical split gives one open chain from frame to frame', () => {
  const t = trace([0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1], 6);
  assert.strictEqual(t.chains.length, 1);
  const p = Array.from(t.chains[0].pts), ys = p.filter((_, i) => i % 2).sort();
  assert.ok(!t.chains[0].closed);
  assert.deepStrictEqual(ys, [0, 1, 2, 3, 4]);
  assert.ok(p.filter((_, i) => i % 2 === 0).every((x) => x === 3));
});

test('a T junction gives three chains that meet at the junction vertex', () => {
  const rows = [0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 2, 2, 2, 0, 0, 0, 2, 2, 2];
  const t = trace(rows, 6);
  assert.strictEqual(t.chains.length, 3);
  const ends = t.chains.flatMap((c) => [c.pts.slice(0, 2), c.pts.slice(-2)].map((e) => e.join()));
  assert.strictEqual(ends.filter((e) => e === '3,2').length, 3);
});

test('an island gives one closed loop of 12 vertices', () => {
  const cells = new Array(49).fill(0);
  for (let y = 2; y < 5; y++) for (let x = 2; x < 5; x++) cells[y * 7 + x] = 1;
  const t = trace(cells, 7);
  assert.strictEqual(t.chains.length, 1);
  assert.ok(t.chains[0].closed);
  assert.strictEqual(t.chains[0].pts.length / 2, 12);
});

test('on random maps every edge is walked exactly once and none lies on the frame', () => {
  const r = rng(11), w = 40, cells = Array.from({ length: w * 30 }, () => Math.floor(r() * 3));
  const t = trace(cells, w);
  assert.strictEqual(t.chains.reduce((s, c) => s + edges(c), 0), t.active);
  for (const c of t.chains) {
    const n = c.pts.length / 2;
    for (let i = 0; i + 1 < n + (c.closed ? 1 : 0); i++) {
      const a = [c.pts[2 * i], c.pts[2 * i + 1]], b = [c.pts[2 * ((i + 1) % n)], c.pts[2 * ((i + 1) % n) + 1]];
      const onFrame = (a[0] === 0 && b[0] === 0) || (a[0] === w && b[0] === w) ||
        (a[1] === 0 && b[1] === 0) || (a[1] === t.h && b[1] === t.h);
      assert.ok(!onFrame, 'frame edge traced: ' + a + ' ' + b);
    }
  }
});

test('Taubin keeps the ends fixed, keeps a loop size, flattens a zig-zag', () => {
  const zig = new Float32Array(2 * 41);
  for (let i = 0; i < 41; i++) { zig[2 * i] = i; zig[2 * i + 1] = i % 2; }
  const s = m.mysTaubin(zig, false, 8);
  assert.deepStrictEqual([s[0], s[1], s[80], s[81]], [0, 0, 40, 0]);
  assert.ok(Math.abs(s[2 * 20 + 1] - 0.5) < 0.15, 'zig-zag not flattened: ' + s[41]);
  const ring = new Float32Array(240);
  for (let i = 0; i < 120; i++) { ring[2 * i] = 30 * Math.cos(i / 19.1); ring[2 * i + 1] = 30 * Math.sin(i / 19.1); }
  const q = m.mysTaubin(ring, true, 16);
  const rad = Math.hypot(q[2 * 7], q[2 * 7 + 1]);
  assert.ok(Math.abs(rad - 30) < 0.9, 'loop shrank to ' + rad);
});
