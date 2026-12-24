/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Mystery cut: cells of about cellMm, same colours, every cell numbered, same page twice.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

/**
 * Runs every stage and returns the state.
 * @param {Object} o options
 * @returns {Object} state
 */
function run(o) {
  const st = m.mysStart(scene(160, 120, 3), collection(), Object.assign({ preset: 'precise' }, o));
  m.mysStages().forEach((n) => m.mysRun(st, n));
  return st;
}

test('cells: every pixel has a cell, the tiling is the same each time, about c pixels wide', () => {
  const a = m.mysCells(200, 100, 20), b = m.mysCells(200, 100, 20);
  assert.deepStrictEqual(Array.from(a.cell), Array.from(b.cell));
  const used = new Set(a.cell);
  assert.ok(used.size >= 35 && used.size <= 80, 'about 50 cells of 20 x 20 in 200 x 100: ' + used.size);
  assert.ok(Math.max(...a.cell) < a.n);
});
test('the cut keeps the colour of every pixel and numbers every cell', () => {
  const plain = run({}), cut = run({ cellMm: 10 });
  const col = (st, i) => st.pal[st.zones.lab[st.zones.zid[i]]].hex;
  for (let i = 0; i < plain.w * plain.h; i += 7) assert.strictEqual(col(cut, i), col(plain, i));
  assert.ok(cut.zones.Z > plain.zones.Z * 2);
  const r = m.mysResult(cut);
  assert.strictEqual(r.stats.unnumbered, 0);
  assert.strictEqual(r.stats.numbered, r.stats.zones);
});
test('neighbouring cells carry the same number, so the outlines do not show the picture', () => {
  const st = run({ cellMm: 10 }), z = st.zones;
  let same = 0;
  for (let i = 0; i + 1 < st.w * st.h; i++) {
    const a = z.zid[i], b = z.zid[i + 1];
    if (a !== b && (i + 1) % st.w && z.lab[a] === z.lab[b]) same++;
  }
  assert.ok(same > 0);
});
test('smaller cells, more zones; 0 means no cut', () => {
  const a = run({ cellMm: 20 }).zones.Z, b = run({ cellMm: 5 }).zones.Z, c = run({}).zones.Z;
  assert.ok(b > a && a > c);
  assert.strictEqual(m.mysOptions({}).cellMm, 0);
});
