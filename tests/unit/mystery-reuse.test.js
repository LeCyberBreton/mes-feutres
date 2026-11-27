/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Keeping the lines and the smoothing for the next calculation gives the same page as computing
 * them again, and the key changes with everything they depend on.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

/**
 * Run every stage as the Worker does, maybe from kept results.
 * @param {Object} grid photo grid
 * @param {Array} items markers
 * @param {Object} over options
 * @param {Object|null} kept from an earlier run
 * @returns {{svg: string, kept: Object, reused: boolean}} the page and what to keep
 */
function run(grid, items, over, kept) {
  const st = m.mysStart(grid, items, over), key = m.mysEarlyKey(st.o, st.plan, 'photo');
  const reused = m.mysReuseEarly(st, kept, key);
  for (const n of m.mysStages()) if (!reused || !m.mysEarly().includes(n)) m.mysRun(st, n);
  return { svg: st.svg, kept: m.mysKeepEarly(st, key), reused };
}

test('another number of colours or fewer markers: same page with the kept lines and smoothing', () => {
  const grid = scene(260, 340, 4), all = collection();
  for (const preset of ['fast', 'precise', 'lead']) {
    const first = run(grid, all, { preset, colors: 14 }, null);
    const fresh = run(grid, all.slice(0, 40), { preset, colors: 10 }, null);
    const again = run(grid, all.slice(0, 40), { preset, colors: 10 }, first.kept);
    assert.ok(again.reused, preset);
    assert.strictEqual(again.svg, fresh.svg, preset);
  }
});

test('the key changes with the photo, the finesse, the orientation and the smoothing options', () => {
  const o = (over) => m.mysOptions(over), plan = (x) => m.mysPlan(x, 900, 1200);
  const k = (over, photo = 1) => m.mysEarlyKey(o(over), plan(o(over)), photo);
  const base = k({ preset: 'precise' });
  assert.strictEqual(k({ preset: 'precise', colors: 11, minSep: 9 }), base);
  for (const other of [k({ preset: 'precise' }, 2), k({ preset: 'ultra' }), k({ preset: 'precise', orient: 'land' }),
    k({ preset: 'precise', blurMm: 0.3 }), k({ preset: 'precise', ink: 1 })]) assert.notStrictEqual(other, base);
});
