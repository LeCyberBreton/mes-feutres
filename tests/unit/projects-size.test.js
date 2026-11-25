/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The mode « Par taille » of a project made from a photo: zone sizes read on a photo of the whole page, the size class of each colour, and the ranges each class proposes.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); };
const col = key => A.markerByKey(key).color;
const first = id => A.M.smap[id].list[0];

/** A white page 300 x 420 with a big red rectangle and a few small green squares: RGBA pixels like canvas.getImageData. */
function page() {
  const w = 300, h = 420, data = new Uint8ClampedArray(w * h * 4).fill(255);
  const paint = (x0, y0, x1, y1, c) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) data.set([c[0], c[1], c[2], 255], (y * w + x) * 4); };
  paint(20, 20, 280, 200, [232, 53, 43]);
  for (let i = 0; i < 6; i++) paint(30 + i * 40, 300, 42 + i * 40, 312, [46, 158, 79]);
  return { data, width: w, height: h };
}

test('the size of the areas of each colour is read on a photo of the whole page, in mm² of an A4 page', () => {
  const [red, green, none] = A.detZoneSizes(page(), ['E8352B', '2E9E4F', '3F7FD9']);
  const pageMm2 = 210 * 297, redShare = (260 * 180) / (300 * 420), greenShare = (12 * 12) / (300 * 420);
  assert.ok(Math.abs(red - redShare * pageMm2) < 0.12 * redShare * pageMm2, 'red ' + red);
  assert.ok(Math.abs(green - greenShare * pageMm2) < 0.5 * greenShare * pageMm2, 'green ' + green);
  assert.equal(none, null);
});

test('the typical size follows the area that holds the middle of the surface, not the dust', () => {
  const img = page();
  for (let i = 0; i < 40; i++) img.data.set([232, 53, 43, 255], ((380 + (i % 3)) * 300 + 5 + i * 6) * 4);
  const [red] = A.detZoneSizes(img, ['E8352B']);
  assert.ok(red > 20000, 'the big rectangle decides: ' + red);
});

test('the size class of a colour: the person\'s choice first, then the measured area at the threshold', () => {
  build();
  const p = { id: 'p', g: 'acrylic', gr: ['acrylic', 'gel'], rp: { mode: 'size', th: 200 }, p: [] };
  assert.equal(A.pjSizeClass(p, ['E8352B', '', 1, 1, 0, null, '', 50]), 's');
  assert.equal(A.pjSizeClass(p, ['E8352B', '', 1, 1, 0, null, '', 500]), 'b');
  assert.equal(A.pjSizeClass(p, ['E8352B', '', 1, 1, 0, null, 'b', 50]), 'b');
  assert.equal(A.pjSizeClass(p, ['E8352B', '', 1, 1]), '');
  assert.equal(A.pjSizeClass(Object.assign({}, p, { rp: { mode: 'size', th: 1000 } }), ['E8352B', '', 1, 1, 0, null, '', 500]), 's');
});

test('the ranges of the small and large areas: the choice when valid, else gel for the small ones', () => {
  build();
  const p = gr => ({ id: 'p', gr, g: gr[0], rp: { mode: 'size' }, p: [] });
  assert.deepEqual([A.pjRp(p(['acrylic', 'gel'])).sm, A.pjRp(p(['acrylic', 'gel'])).bg], ['gel', 'acrylic']);
  assert.deepEqual([A.pjRp(p(['acrylic', 'alcohol'])).sm, A.pjRp(p(['acrylic', 'alcohol'])).bg], ['alcohol', 'acrylic']);
  const q = Object.assign(p(['acrylic', 'gel']), { rp: { mode: 'size', sm: 'acrylic', bg: 'acrylic' } });
  assert.notEqual(A.pjRp(q).sm, A.pjRp(q).bg);
  assert.equal(A.pjRp({ id: 'x', g: 'acrylic', p: [] }).mode, 'color');
});

test('in the mode « Par taille » each colour is proposed a marker of the range of its size only', () => {
  build();
  const e = (hex, area) => [hex, '', 10, 10, 0, null, '', area];
  const p = { id: 'p', g: 'acrylic', gr: ['acrylic', 'gel'], rp: { mode: 'size', th: 200 }, p: [e(col('gn-360:600'), 50), e(col('gn-360:601'), 900), e(col('gn-360:602'), undefined)] };
  const rows = A.pjRows(p), kind = r => r.use && r.use.m.set.product.kind;
  assert.deepEqual(rows.map(r => r.sz), ['s', 'b', '']);
  assert.equal(kind(rows[0]), 'gel');
  assert.equal(kind(rows[1]), 'acrylic');
  assert.ok(rows[2].cands.some(c => c.m.set.product.kind === 'acrylic'), 'a colour that was not measured keeps all the ranges');
  const color = A.pjRows(Object.assign({}, p, { rp: { mode: 'color' } }));
  assert.deepEqual(color.map(r => r.sz), ['', '', '']);
});

test('a page made by the app has no size mode: its markers were chosen with its zones', () => {
  build();
  const p = { id: 'p', a: 1, g: 'acrylic', gr: ['acrylic', 'gel'], rp: { mode: 'size' }, p: [] };
  assert.equal(A.pjSizeOn(p), false);
  assert.equal(A.pjSizeHTML(p), '');
});

test('measuring a photo writes the area of each colour into the project and clears the size choices', () => {
  build();
  const cv = { width: 300, height: 420, getContext: () => ({ getImageData: () => page() }) };
  const p = { id: 'p', g: 'acrylic', gr: ['acrylic', 'gel'], p: [['E8352B', '', 1, 1, 0, null, 's'], ['2E9E4F', '', 2, 2], ['3F7FD9', '', 3, 3]] };
  const out = A.pjSizeRead(p, cv);
  assert.deepEqual(out.map(e => e[6]), ['', '', '']);
  assert.ok(out[0][7] > 20000 && out[1][7] < 500 && out[2][7] === undefined);
  assert.equal(out[0][0], 'E8352B');
  assert.ok(first('gn-360'));
});
