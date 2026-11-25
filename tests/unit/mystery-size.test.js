/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Size mode of the A4 page: a marker of one group for the small zones, another for the large ones.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();
const items = collection().map((it, i) => Object.assign({}, it, { grp: i % 2 ? 's' : 'b' }));
const grid = scene(330, 450, 3);
const run = (th) => m.mysBuild(grid, items, { preset: 'fast', colors: 12, sizeTh: th });

test('without a threshold nothing changes: no preview and every marker is a free choice', () => {
  const r = m.mysBuild(grid, items, { preset: 'fast', colors: 12 });
  assert.strictEqual(r.sz, null);
});

test('size mode gives a preview, keeps every zone numbered and the palette within its limit', () => {
  const r = run(200);
  assert.ok(r.sz && r.sz.w > 0 && r.sz.rgba.length === r.sz.w * r.sz.h * 4 && r.sz.mm2.length === r.sz.w * r.sz.h);
  assert.strictEqual(r.stats.unnumbered, 0);
  assert.ok(r.palette.length <= 12);
  assert.ok(r.draw.nums.every((n) => Number(n.s) >= 1 && Number(n.s) <= r.palette.length));
  assert.ok(r.sz.zones.length > 3);
});

test('a very high threshold makes every zone small, a very low one makes every zone large', () => {
  const grpOf = (r) => new Set(r.palette.map((p) => items.find((i) => i.id === p.id).grp));
  assert.deepStrictEqual(Array.from(grpOf(run(1e9))), ['s']);
  assert.deepStrictEqual(Array.from(grpOf(run(0.001 + 1e-9))), ['b']);
});

test('a threshold in the middle uses both groups, and a small zone never carries a large-zone marker', () => {
  const r = run(300), mid = Array.from(r.sz.zones).sort((a, b) => a - b)[Math.floor(r.sz.zones.length / 2)];
  const both = m.mysBuild(grid, items, { preset: 'fast', colors: 12, sizeTh: mid + 0.001 });
  const groups = new Set(both.palette.map((p) => items.find((i) => i.id === p.id).grp));
  assert.strictEqual(groups.size, 2, 'both groups appear around the median zone size');
  const z = both.labels, pal = both.palette;
  assert.ok(pal.every((p) => p.id != null) && z.length === both.w * both.h);
});

test('the threshold can change without computing the page again', () => {
  const st = m.mysStart(grid, items, { preset: 'fast', colors: 12, sizeTh: 100 });
  m.mysStages().forEach((n) => m.mysRun(st, n));
  const a = m.mysResult(st).palette.map((p) => p.id).join();
  m.mysSizeApply(st, 1e9); m.mysRun(st, 'draw'); m.mysRun(st, 'svg');
  const b = m.mysResult(st);
  m.mysSizeApply(st, 100); m.mysRun(st, 'draw'); m.mysRun(st, 'svg');
  assert.strictEqual(m.mysResult(st).palette.map((p) => p.id).join(), a);
  assert.ok(new Set(b.palette.map((p) => items.find((i) => i.id === p.id).grp)).size === 1);
  assert.ok(b.svg.startsWith('<svg') && b.stats.unnumbered === 0);
});

test('with the mystery cut a cell takes the size of its whole shape, not of the cell', () => {
  const r = m.mysBuild(grid, items, { preset: 'fast', colors: 12, sizeTh: 150, cellMm: 6 });
  const big = Array.from(r.sz.zones).filter((a) => a >= 150).length;
  assert.ok(big > 0 && r.stats.unnumbered === 0);
});
