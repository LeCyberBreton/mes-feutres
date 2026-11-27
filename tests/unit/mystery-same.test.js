/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The faster grid filters give exactly the values of their plain versions (tests/unit/mystery/plain*.js).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { rng } = require('./mystery/scene');
const plain = Object.assign({}, require('./mystery/plain'), require('./mystery/plain-filters'));
const m = load();

/**
 * A noisy RGB grid with a few hard edges.
 * @param {number} w width
 * @param {number} h height
 * @param {number} seed random seed
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function grid(w, h, seed) {
  const r = rng(seed), rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0; i < rgb.length; i++) rgb[i] = ((i / 3 | 0) % w < w / 2 ? 60 : 190) + (r() - 0.5) * 80;
  return { w, h, rgb };
}

test('the blur by blocks gives the plain blur, bit for bit, at any size', () => {
  for (const [w, h, s] of [[1, 1, 1], [7, 5, 0.5], [33, 65, 2], [70, 40, 6], [129, 31, 3.3]]) {
    const g = grid(w, h, w + h), a = plain.plainBlur(g, s).rgb, b = m.mysBlur(g, s).rgb;
    assert.deepStrictEqual(Buffer.from(b), Buffer.from(a), `${w}×${h}, sigma ${s}`);
  }
});

test('with a mask, the needed pixels are the plain blur and the blocks without any are skipped', () => {
  const w = 100, h = 90, g = grid(w, h, 5), want = new Float32Array(w * h), r = rng(9);
  for (let i = 0; i < 40; i++) want[Math.floor(r() * w * h)] = r();
  want[0] = 0.5; want[w * h - 1] = 1;
  const a = plain.plainBlur(g, 4).rgb, b = m.mysBlur(g, 4, want).rgb, B = m.mysBlockSide(), need = m.mysBlocks(want, w, h, B);
  let kept = 0;
  for (let i = 0; i < w * h; i++) {
    const blk = need[Math.floor(i / w / B) * Math.ceil(w / B) + Math.floor((i % w) / B)];
    for (let c = 0; c < 3; c++) assert.strictEqual(b[3 * i + c], blk ? a[3 * i + c] : 0);
    kept += blk;
  }
  assert.ok(kept > 0 && kept < w * h);
});

test('the photo without texture is kept as it is by mysDetex', () => {
  const w = 50, h = 40, rgb = new Uint8ClampedArray(w * h * 3).fill(120), g = { w, h, rgb };
  assert.deepStrictEqual(Buffer.from(m.mysDetex(g, 3, 4).rgb), Buffer.from(rgb));
});

test('the fill from the nearest known pixel gives the plain one', () => {
  const w = 61, h = 47, r = rng(3), a = new Int32Array(w * h), k = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) if (r() < 0.03) { k[i] = 1; a[i] = 1 + Math.floor(r() * 9); }
  const b = a.slice(), kb = k.slice();
  plain.plainFill(a, k, w, h); m.mysFill(b, kb, w, h);
  assert.deepStrictEqual(b, a);
  assert.deepStrictEqual(kb, k);
});

test('the box filter and the minimum and maximum filters give the plain ones, bit for bit', () => {
  for (const [w, h, rad] of [[1, 1, 1], [9, 4, 3], [40, 23, 2], [57, 70, 8], [30, 5, 12]]) {
    const r = rng(w * h), v = new Float32Array(w * h).map(() => (r() < 0.1 ? 0 : r() * 255 - 40));
    const a = v.slice(), b = v.slice();
    plain.plainBox2(a, new Float32Array(w * h), w, h, rad);
    m.mysBox2(b, new Float32Array(w * h), w, h, rad);
    assert.deepStrictEqual(Buffer.from(b.buffer), Buffer.from(a.buffer), `box ${w}×${h} r ${rad}`);
    for (const max of [true, false]) {
      const p = plain.plainSpread(v, w, h, rad, max), q = m.mysSpread(v, w, h, rad, max);
      assert.deepStrictEqual(Buffer.from(q.buffer), Buffer.from(p.buffer), `spread ${w}×${h} r ${rad} ${max}`);
    }
  }
});

test('the smoothing by bands gives the whole smoothing, and a too narrow overlap does not', () => {
  const g = grid(90, 160, 8), cut = (o, s, n, halo) => {
    const out = new Uint8ClampedArray(g.rgb.length);
    for (const b of m.mysBands(g.h, n, halo)) mysPaste(out, m.mysSmoothGrid(m.mysBandCut(g, b), o, s), b);
    return out;
  };
  const mysPaste = (out, part, b) => m.mysBandPaste(out, part, b, g.w);
  for (const [preset, s] of [['normal', 0.33], ['precise', 0.125], ['ultra', 0.1], ['lead', 0.2]]) {
    const o = m.mysOptions({ preset }), whole = m.mysSmoothGrid(g, o, s), reach = m.mysSmoothReach(o, s);
    for (const n of [2, 3, 5]) assert.deepStrictEqual(Buffer.from(cut(o, s, n, reach)), Buffer.from(whole), preset);
    if (reach > 4) assert.notDeepStrictEqual(Buffer.from(cut(o, s, 4, 2)), Buffer.from(whole), preset);
  }
});

test('helpers only with four processors or more, and bands only for big grids', () => {
  assert.deepStrictEqual([0, 1, 2, 3, 4, 6, 8, 16].map(m.mysHelpers), [0, 0, 0, 0, 2, 3, 3, 3]);
  const st = (w, h) => ({ w, h, o: m.mysOptions({ preset: 'precise' }), plan: { s: 0.125 } });
  assert.strictEqual(m.mysTeamSize(st(1320, 1900), 8), 4);
  assert.strictEqual(m.mysTeamSize(st(1320, 1900), 2), 1);
  assert.strictEqual(m.mysTeamSize(st(600, 800), 8), 1);
});
