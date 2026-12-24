/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Detail tests: smoothing reach in millimetres, 6-bit histogram, walled cells opened,
 * the presets from the least to the most detailed.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

test('smoothing taps double until the reach is covered', () => {
  assert.deepStrictEqual(m.mysSmoothSteps(0), [1]);
  assert.deepStrictEqual(m.mysSmoothSteps(2), [1]);
  assert.deepStrictEqual(m.mysSmoothSteps(5.6), [1, 2]);
  assert.deepStrictEqual(m.mysSmoothSteps(7), [1, 2, 4]);
});

test('a wider reach still keeps a sharp edge and copies when there is no pass', () => {
  const w = 40, h = 10, rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0; i < w * h; i++) rgb.fill(i % w < 20 ? 40 : 200, i * 3, i * 3 + 3);
  const out = m.mysSmooth({ w, h, rgb }, 1, 30, 6).rgb, at = (x) => out[(5 * w + x) * 3];
  assert.ok(at(21) - at(18) > 140, 'edge was blurred');
  const copy = m.mysSmooth({ w, h, rgb }, 0, 30, 6).rgb;
  assert.notStrictEqual(copy, rgb);
  assert.deepStrictEqual(Array.from(copy), Array.from(rgb));
});

test('6-bit histogram splits close dark colours that 5 bits join, and assignment follows it', () => {
  const rgb = Uint8ClampedArray.from([8, 8, 8, 12, 12, 12]);
  assert.strictEqual(m.mysHist(rgb, 2).m, 1);
  const h6 = m.mysHist(rgb, 2, 6);
  assert.strictEqual(h6.m, 2);
  assert.strictEqual(h6.bits, 6);
  const pal = [{ lab: m.mysLab(8, 8, 8) }, { lab: m.mysLab(12, 12, 12) }];
  assert.deepStrictEqual(Array.from(m.mysAssign(h6, rgb, 2, pal)), [0, 1]);
});

test('a cell walled in by light lines is opened towards the cell beyond', () => {
  const w = 30, h = 9, ink = m.mysInk(), lab = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) lab[y * w + 14] = lab[y * w + 15] = ink;
  const st = { lab, w, h, o: { lineMm: 0.25 }, plan: { s: 0.25 } }, z = m.mysFlood(lab, w, h);
  assert.strictEqual(m.mysUnwall(st, z, []), 0);
  assert.strictEqual(m.mysUnwall(st, z, [z.zid[0]]), 1);
  assert.ok(!st.lab.includes(ink), 'the wall is still there');
  assert.strictEqual(m.mysFlood(st.lab, w, h).Z, 1);
});

test('presets go from the least to the most detailed', () => {
  const px = ['normal', 'fine', 'precise', 'ultra'].map((p) => m.mysOptions({ preset: p }));
  for (let i = 1; i < px.length; i++) {
    assert.ok(px[i].pxPerMm > px[i - 1].pxPerMm, 'grid');
    assert.ok(px[i].minAreaMm2 <= px[i - 1].minAreaMm2, 'smallest zone');
  }
  assert.ok(px[3].digitMm < px[2].digitMm && px[3].digitMinMm < px[2].digitMinMm);
});

test('the ultra preset builds a page where every zone has its number', () => {
  const r = m.mysBuild(scene(180, 250, 4), collection(), { preset: 'ultra', colors: 20 });
  assert.strictEqual(r.stats.unnumbered, 0);
  assert.ok(r.stats.zones > 0 && r.svg.startsWith('<'));
});

test('a grey gradient gets close shades in precise, ultra and lead, not in normal', () => {
  const greys = Array.from({ length: 52 }, (_, i) => ({ hex: '#' + (i * 5).toString(16).padStart(2, '0').repeat(3) }));
  const w = 256, h = 40, rgb = new Uint8ClampedArray(w * h * 3).map((v, i) => Math.floor(i / 3) % w);
  const used = (preset) => {
    const st = m.mysStart({ w, h, rgb }, greys, { preset, colors: 50, ink: 0 });
    ['ink', 'smooth', 'palette'].forEach((n) => m.mysRun(st, n));
    return st.pal.length;
  };
  const far = used('normal');
  for (const p of ['precise', 'ultra', 'lead']) assert.ok(used(p) > 1.5 * far, p + ': ' + used(p) + ' against ' + far);
});
