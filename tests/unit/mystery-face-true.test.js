/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « Visages » mode is faithful: irises and teeth keep their colour, the skin is not stained.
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
 * Mean colour (Lab) of the page and of the picture in a small disc.
 * @param {Object} st state after the merge
 * @param {Object} g picture
 * @param {number[]} at [x, y, radius]
 * @returns {number} CIEDE2000 between the two means
 */
function off(st, g, at) {
  const a = [0, 0, 0], b = [0, 0, 0];
  let n = 0;
  for (let i = 0; i < st.lab.length; i++) {
    if (Math.hypot((i % g.w) - at[0], Math.floor(i / g.w) - at[1]) > at[2]) continue;
    const p = m.mysLab(...g.rgb.slice(3 * i, 3 * i + 3)), q = st.pal[st.lab[i]].lab;
    for (let c = 0; c < 3; c++) { a[c] += p[c]; b[c] += q[c]; }
    n++;
  }
  return m.mysDe00(...a.map((v) => v / n), ...b.map((v) => v / n));
}

test('the iris and the teeth keep their own colour, whatever the skin', () => {
  const eyes = [[70, 110, 90], [245, 242, 238], [238, 230, 212]].map((c, i) => ({ id: 'e' + i, name: 'e' + i,
    hex: '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('') }));
  for (const skin of SKINS) {
    const g = portrait(840, 1120, skin, false, true), st = m.mysStart(g, items.concat(eyes), { preset: 'face', colors: 40 });
    for (const name of ['ink', 'smooth', 'palette', 'assign', 'mode', 'merge']) m.mysRun(st, name);
    assert.ok(off(st, g, [420, 586, 12]) < 6, 'teeth: ' + off(st, g, [420, 586, 12]));
    assert.ok(off(st, g, [343, 455, 2]) < 8, 'iris: ' + off(st, g, [343, 455, 2]));
  }
});

test('neighbouring shades of skin get markers that differ as they do, not one orange and one green', () => {
  const lab = [[70, 14, 18], [66, 14, 18]], pal = [[70, 14, 18], [66.5, 8, 22], [66, 20, 14], [65, 14, 18.5]];
  const st = { w: 4, h: 2, plan: { s: 1 }, own: [[0, 1, 2]], pal: pal.map((v) => ({ lab: v })), lab: new Uint8Array(8),
    cls: new Uint8Array(8).fill(3), flab: Float32Array.from([0, 0, 1, 1, 0, 0, 1, 1].flatMap((k) => lab[k])) };
  const id = Int32Array.from([0, 0, 1, 1, 0, 0, 1, 1]);
  st.own = [[0, 1, 2, 3]];
  m.mysFaceMark(st, id, 2);
  assert.deepEqual(Array.from(st.lab), [0, 0, 3, 3, 0, 0, 3, 3]);
});

test('the pupil is darker than the iris, and the reflection of the light stays white paper', () => {
  for (const skin of SKINS) {
    const g = portrait(840, 1120, skin, false, true), black = { id: 'k', name: 'k', hex: '#101010' };
    const r = m.mysBuild(g, items.concat(black), { preset: 'face', colors: 40, paperNote: 'white' });
    const at = (x, y) => r.palette[r.labels[y * g.w + x]], L = (p) => m.mysLab(...m.mysHexRgb(p.hex))[0];
    assert.equal(at(349, 444).id, 'paper');
    assert.ok(L(at(356, 453)) < L(at(343, 456)) - 5, 'pupil and iris');
    assert.equal(r.stats.unnumbered, 0);
  }
});
