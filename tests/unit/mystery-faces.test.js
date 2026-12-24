/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « Visages » mode: faces found, map of their parts, more colours and an outline for the face,
 * every zone numbered, and a page made as any other when there is nobody.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./mystery/load');
const { portrait } = require('./mystery/portrait');
const { collection } = require('./mystery/scene');
const m = load();
const SKINS = [[224, 172, 140], [176, 122, 88], [104, 68, 50]];
const browns = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => SKINS.map((s, k) => ({ id: 's' + k + i, name: 's' + k + i,
  hex: '#' + s.map((v) => Math.min(255, Math.round(v * (0.72 + i * 0.045))).toString(16).padStart(2, '0')).join('') })));
const items = collection().concat(browns);

/**
 * Run the stages up to the merge.
 * @param {Object} g grid
 * @param {Object} [over] options
 * @returns {Object} state
 */
function merged(g, over) {
  const st = m.mysStart(g, items, Object.assign({ preset: 'face', colors: 40 }, over));
  for (const name of ['ink', 'smooth', 'palette', 'assign', 'mode', 'merge']) m.mysRun(st, name);
  return st;
}

test('a drawn face is found whatever the tone of the skin, and nobody on the empty wall', () => {
  for (const skin of SKINS) {
    const f = m.mysFaceFind(portrait(420, 560, skin));
    assert.equal(f.length, 1);
    assert.ok(Math.hypot(f[0].x - 210, f[0].y - 250) < 25, 'near the middle of the face');
    assert.ok(Math.abs(f[0].p[0] - 176) < 14 && Math.abs(f[0].p[2] - 244) < 14, 'the eyes');
  }
  assert.equal(m.mysFaceFind(portrait(420, 560, SKINS[0], true)).length, 0);
});

test('the map tells the eyes, the skin, the hair and the wall apart', () => {
  const st = merged(portrait(420, 560)), at = (x, y) => st.part[y * 420 + x];
  assert.equal(at(177, 226), 4); assert.equal(at(210, 295), 4);
  assert.equal(at(160, 265), 3); assert.equal(at(210, 130), 2);
  assert.equal(at(30, 60), 0); assert.equal(at(210, 520), 0);
});

test('the outline of the face is a border of zones even before a wall of the same colour', () => {
  for (const skin of SKINS) {
    const st = merged(portrait(420, 560, skin)), side = new Map();
    for (let i = 0; i < st.part.length; i++) {
      const z = st.zones.zid[i], q = side.get(z) || [0, 0];
      q[st.part[i] ? 1 : 0]++; side.set(z, q);
    }
    let bad = 0;
    for (const [a, b] of side.values()) bad += Math.min(a, b);
    assert.ok(bad < 0.02 * st.part.length, 'zones that spill over the outline: ' + bad);
  }
});

test('every zone has its number, from the lightest marker to the darkest', () => {
  const r = m.mysBuild(portrait(420, 560), items, { preset: 'face', colors: 40 });
  assert.equal(r.stats.unnumbered, 0);
  assert.equal(r.stats.faces[0], 1);
  assert.ok(r.stats.faces[1] > 60, 'width of the face in mm: ' + r.stats.faces[1]);
  assert.equal(r.draw.nums.length, r.stats.zones);
  assert.ok(r.palette.length <= 40);
  const L = r.draw.rows.filter((q) => q.rgb).map((q) => m.mysLab(...q.rgb)[0]);
  assert.ok(L.every((v, i) => !i || v <= L[i - 1] + 1e-6), 'numbers go from light to dark');
});

test('without a face the page is made as any other, and says so', () => {
  const r = m.mysBuild(portrait(420, 560, SKINS[0], true), items, { preset: 'face', colors: 20 });
  assert.equal(r.stats.faces[0], 0);
  assert.equal(r.stats.unnumbered, 0);
  assert.equal(m.mysBuild(portrait(200, 260), items, { preset: 'fast' }).stats.faces, undefined);
});

test('the kept first stages give the same page with another number of colours', () => {
  const g = portrait(420, 560), a = m.mysStart(g, items, { preset: 'face', colors: 40 });
  m.mysRun(a, 'ink'); m.mysRun(a, 'smooth');
  const kept = m.mysKeepEarly(a, 'k'), b = m.mysStart(g, items, { preset: 'face', colors: 60 });
  assert.equal(m.mysReuseEarly(b, kept, 'k'), true);
  for (const name of m.mysStages().slice(2)) m.mysRun(b, name);
  assert.ok(m.mysResult(b).svg === m.mysBuild(g, items, { preset: 'face', colors: 60 }).svg, 'same page');
});
