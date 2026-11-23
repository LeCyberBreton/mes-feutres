/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Ink stage tests: lead detection, walled zones, centre lines, chains, preset, options.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

/**
 * A 200 x 200 "stained glass": four coloured cells cut by a black cross 4 px wide, plus a short
 * black line that starts inside the top left cell and stops (a leaf vein).
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function glass() {
  const w = 200, h = 200, rgb = new Uint8ClampedArray(w * h * 3);
  const cols = [[230, 200, 60], [60, 160, 230], [70, 190, 90], [220, 80, 80]];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = cols[(y >= 100 ? 2 : 0) + (x >= 100 ? 1 : 0)];
      const ink = Math.abs(x - 100) < 2 || Math.abs(y - 100) < 2 || (Math.abs(y - 50) < 2 && x > 20 && x < 70);
      rgb.set(ink ? [15, 15, 15] : c, (y * w + x) * 3);
    }
  }
  return { w, h, rgb };
}
const opts = { ink: 1, minAreaMm2: 2, minWidthMm: 0.6, pxPerMm: 1, colors: 6, minColors: 3 };

test('ink off by default: the ink stage is a no-op and nothing is stamped', () => {
  const st = m.mysStart(scene(120, 90, 1), collection(), {});
  m.mysRun(st, 'ink');
  assert.strictEqual(st.ink, undefined);
  assert.strictEqual(m.mysOptions({}).ink, 0);
  assert.strictEqual(m.mysOptions({ preset: 'lead' }).ink, 1);
  assert.strictEqual(m.mysStages()[0], 'ink');
});
test('mask: the cross and the vein are ink, the glass is not', () => {
  const g = glass(), o = m.mysOptions(opts), ink = m.mysInkMask(g, o, 1);
  const at = (x, y) => ink[y * 200 + x];
  assert.ok(at(100, 10) && at(10, 100) && at(100, 190), 'cross');
  assert.ok(at(40, 50), 'vein');
  assert.ok(!at(50, 20) && !at(150, 150) && !at(30, 170), 'glass');
});
test('the lines never take a palette colour and the cells stay four zones', () => {
  const o = Object.assign({}, opts, { minAreaMm2: 0.5 });
  const r = m.mysBuild(glass(), collection(), o);
  assert.ok(r.palette.every((c) => m.mysCatalog([{ hex: c.hex }])[0].lab[0] > 25));
  assert.strictEqual(r.stats.zones, 4);
  assert.strictEqual(r.stats.numbered, 4);
});
test('a vein inside a zone is drawn as its own chain, a border is not drawn twice', () => {
  const st = m.mysStart(glass(), collection(), Object.assign({}, opts, { minAreaMm2: 0.5 }));
  ['ink', 'smooth', 'palette', 'assign', 'mode', 'merge'].forEach((n) => m.mysRun(st, n));
  const chains = m.mysInkChains(st);
  assert.ok(chains.some((c) => c.pts[0] > 15 && c.pts[0] < 75 && Math.abs(c.pts[1] - 50) < 3));
  const onCross = chains.filter((c) => c.pts.every((v, i) => (i % 2 ? true : Math.abs(v - 100) > 4)));
  assert.ok(chains.length - onCross.length <= 2, 'few chains left on the cross');
});
test('skeleton: a thick bar becomes one centre line, walked in one chain', () => {
  const w = 40, h = 20, mask = new Uint8Array(w * h);
  for (let y = 8; y < 12; y++) for (let x = 5; x < 35; x++) mask[y * w + x] = 1;
  const sk = m.mysSkeleton(mask, w, h), ch = m.mysSkelChains(sk, w, h);
  assert.strictEqual(ch.length, 1);
  assert.ok(ch[0].pts.length / 2 >= 24 && ch[0].pts.length / 2 <= 32);
  assert.ok(Math.abs(ch[0].pts[1] - 10) <= 1.5);
});
test('filters: local levels follow uneven light, spread is a window min / max', () => {
  const w = 30, h = 10, y = new Float32Array(w * h).map((_, i) => ((i % w) < 15 ? 200 : 100));
  const lo = m.mysSpread(y, w, h, 1, false), hi = m.mysSpread(y, w, h, 1, true);
  assert.strictEqual(lo[14], 100);
  assert.strictEqual(hi[14], 200);
  const wh = m.mysLevels(y, w, h, 5, 1, true);
  assert.ok(wh[0] > 150 && wh[w - 1] < 150);
});
test('the whole run stays valid in lead mode: SVG parses, every numbered zone has a spot', () => {
  const r = m.mysBuild(glass(), collection(), opts);
  assert.ok(r.svg.startsWith('<svg') && r.svg.trim().endsWith('</svg>'));
  assert.strictEqual(r.stats.numbered + r.stats.unnumbered, r.stats.zones);
  assert.ok(m.mysStages().every((k) => typeof r.stats.ms[k] === 'number'));
});
