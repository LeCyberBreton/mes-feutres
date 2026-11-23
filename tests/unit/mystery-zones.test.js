/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Zone clean-up tests: merging, number spots, thin parts, palette compaction.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const m = load();

/**
 * State for a label map where one pixel is `s` mm (the merge rules are in millimetres).
 * @param {Uint8Array} lab labels
 * @param {number} w width
 * @param {number} h height
 * @param {number} s mm per pixel
 * @param {number} nPal palette size
 * @returns {Object} state
 */
function state(lab, w, h, s, nPal) {
  const o = m.mysOptions({});
  const pal = m.mysCatalog(['#202020', '#c04040', '#40c040', '#4040c0'].slice(0, nPal).map((hex) => ({ hex })));
  const st = { o, w, h, lab, pal, plan: { s, minArea: o.minAreaMm2 / (s * s) } };
  m.mysPalDe(st);
  return st;
}

/**
 * Two 100 x 100 halves (labels 1, 2), optionally with extra paint.
 * @param {function(Uint8Array, number)} paint edits the map
 * @returns {Object} state at 0.3 mm per pixel
 */
function halves(paint) {
  const w = 200, h = 100, lab = new Uint8Array(w * h).map((_, i) => (i % w < 100 ? 1 : 2));
  paint(lab, w);
  return state(lab, w, h, 0.3, 4);
}

test('a speck is absorbed by its surroundings; big zones stay', () => {
  const st = halves((lab, w) => { for (let y = 40; y < 43; y++) for (let x = 40; x < 43; x++) lab[y * w + x] = 3; });
  m.mysMerge(st);
  assert.strictEqual(st.zones.Z, 2);
  assert.strictEqual(st.lab[41 * 200 + 41], 1);
  assert.strictEqual(st.spots.filter((v) => v < 0).length, 0);
});

test('a number spot exists for a 6 mm zone and not for a 2 mm one', () => {
  const lab = new Uint8Array(100 * 100).fill(0);
  const put = (x0, size, v) => { for (let y = 20; y < 20 + size; y++) for (let x = x0; x < x0 + size; x++) lab[y * 100 + x] = v; };
  put(10, 20, 1);
  put(60, 7, 2);
  const st = state(lab, 100, 100, 0.3, 3), z = m.mysFlood(lab, 100, 100);
  st.dist = m.mysDist(z.zid, 100, 100);
  const spots = m.mysSpots(st, z, m.mysPeaks(z.zid, st.dist, z.Z, 100, 100));
  assert.ok(spots[z.zid[30 * 100 + 20]] >= 0, 'the 6 mm zone must get a spot');
  assert.strictEqual(spots[z.zid[22 * 100 + 62]], -1, 'the 2 mm zone cannot hold a number');
});

test('thin tails are cut, wide shapes keep their outline', () => {
  const w = 120, h = 80, lab = new Uint8Array(w * h).fill(0);
  for (let y = 15; y < 65; y++) for (let x = 10; x < 60; x++) lab[y * w + x] = 1;
  for (let y = 38; y < 40; y++) for (let x = 60; x < 110; x++) lab[y * w + x] = 1;
  const st = state(lab, w, h, 0.3, 2), z = m.mysFlood(lab, w, h);
  st.dist = m.mysDist(z.zid, w, h);
  assert.ok(m.mysThin(st));
  assert.strictEqual(st.lab[39 * w + 100], 0, 'tail tip should be gone');
  assert.strictEqual(st.lab[39 * w + 30], 1);
  let body = 0;
  for (let y = 15; y < 65; y++) for (let x = 10; x < 60; x++) body += st.lab[y * w + x] === 1 ? 1 : 0;
  assert.ok(body > 2500 * 0.97, 'body shrank: ' + body);
});

test('compaction renumbers the labels that are still used', () => {
  const lab = Uint8Array.from([0, 0, 2, 2, 0, 2]), st = state(lab, 6, 1, 0.3, 4);
  st.zones = { Z: 3, lab: Uint8Array.from([0, 2, 2]) };
  m.mysCompact(st);
  assert.deepStrictEqual(Array.from(st.lab), [0, 0, 1, 1, 0, 1]);
  assert.strictEqual(st.pal.length, 2);
  assert.deepStrictEqual(Array.from(st.zones.lab), [0, 1, 1]);
});
