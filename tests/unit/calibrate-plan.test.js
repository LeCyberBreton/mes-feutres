/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » : the markers to measure, the pairing with the strokes, the rows to check and the patch that saves the colours.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); return A.M; };

test('the first markers proposed are the next ones that have no colour of their own', () => {
  build();
  const set = A.M.smap['gn-360'];
  assert.deepEqual(A.calFirst(set), set.list.slice(0, 12));
  const own = Object.fromEntries(set.list.slice(0, 5).map(n => ['gn-360:' + n, 'AA0000']));
  build({ c: own });
  assert.deepEqual(A.calFirst(A.M.smap['gn-360']), set.list.slice(5, 17));
  assert.equal(A.calOwn(A.M.smap['gn-360']), 5);
  const all = Object.fromEntries(A.M.smap['cr-80'].list.map(n => ['cr-80:' + n, 'AA0000']));
  build({ c: all });
  assert.deepEqual(A.calFirst(A.M.smap['cr-80']), A.M.smap['cr-80'].list.slice(0, 12), 'when all are done, start again from the first');
});

test('the numbers typed are kept when they belong to the set, in the order given, without repeats', () => {
  build();
  const set = A.M.smap['gn-360'], [a, b, c] = set.list;
  assert.deepEqual(A.calParse(set, `${a}-${c}`).list.length >= 1, true);
  const r = A.calParse(set, `${c}, ${a} ${a} 99999 x?y`);
  assert.deepEqual(r.list, [c, a]);
  assert.deepEqual(r.unknown, ['x?y', '99999']);
  assert.equal(A.calParse(set, '').list.length, 0);
  assert.ok(A.calParse(set, set.list.join(',')).list.length <= 40, 'one sheet of paper takes 40 strokes at most');
});

test('first pairing: one stroke per marker in reading order; missing strokes leave empty rows, extra ones go after', () => {
  assert.deepEqual(A.calSlots(3, 3), [0, 1, 2]);
  assert.deepEqual(A.calSlots(4, 2), [0, 1, -1, -1]);
  assert.deepEqual(A.calSlots(2, 4), [0, 1, 2, 3]);
});

test('swap, gap and drop fix the pairing without losing a stroke by mistake', () => {
  assert.deepEqual(A.calSwap([0, 1, 2, 3], 0, 2), [2, 1, 0, 3]);
  assert.deepEqual(A.calGap([0, 1, 2, 3], 1, 4), [0, -1, 1, 2, 3], 'no stroke for marker 2: the next strokes move down, the last one is kept on an extra row');
  assert.deepEqual(A.calGap([0, 1, 2, -1], 1, 4), [0, -1, 1, 2]);
  assert.deepEqual(A.calGap([0, 1, 2, 3, 4], 1, 4), [0, -1, 1, 2, 3, 4], 'strokes in excess stay on their extra rows');
  assert.deepEqual(A.calDrop([0, 1, 2, 3], 1, 3), [0, 2, 3]);
  assert.deepEqual(A.calDrop([0, 1, 2], 0, 3), [1, 2, -1], 'a marker left without a stroke at the end');
  assert.deepEqual(A.calDrop([0, -1, 1, 2, 3], 1, 4), [0, 1, 2, 3], 'dropping an empty row undoes a gap');
  const s = [0, 1, 2, 3];
  A.calSwap(s, 0, 1); A.calGap(s, 0, 4); A.calDrop(s, 0, 4);
  assert.deepEqual(s, [0, 1, 2, 3], 'the arrays given are not changed');
});

test('a stroke that looks more like another marker of the sheet is a doubt; a colour far from all of them is not', () => {
  const cur = ['E8352B', '3F7FD9', '4CAF50', ''];
  const ok = A.calDoubts(cur, ['E5402F', '3A80DA', '4CAF50', '123456']);
  assert.deepEqual(ok, [null, null, null, null], 'close to its own colour, and nothing to compare for a marker without colour');
  const swapped = A.calDoubts(cur, ['3A80DA', 'E5402F', '4CAF50', '']);
  assert.equal(swapped[0].to, 1);
  assert.equal(swapped[1].to, 0);
  assert.equal(swapped[2], null);
  assert.ok(swapped[0].d > 10);
  assert.equal(A.calDoubts(cur, ['', '', '', ''])[0], null, 'no stroke, no doubt');
  const alone = A.calDoubts(['E8352B', '', ''], ['00FF00', '', '']);
  assert.equal(alone[0], null, 'the ink is far from the cap but no other marker explains it: it is just different');
});

test('the patch gives each marker the colour read and leaves out the rows that were not confirmed', () => {
  build();
  const set = A.M.smap['gn-360'], [a, b, c] = set.list;
  const patch = A.calPatch(set, [a, b, c], ['aa0000', '', '00BB11'], new Set([2]));
  assert.deepEqual(patch, { c: { ['gn-360:' + a]: 'AA0000' } });
  build();
  A.applyPatch(A.S, patch); A.set('M', A.buildModel());
  assert.equal(A.markerByKey('gn-360:' + a).color, 'AA0000', 'the colour of the person is the first one used');
  A.applyPatch(A.S, A.inversePatch(A.S, patch));
});

test('a list of numbers is written as a short spec, the way it is typed', () => {
  assert.equal(A.calSpec(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']), '1-12');
  assert.equal(A.calSpec(['600', '601', '602', '610']), '600-602, 610');
  assert.equal(A.calSpec(['008', '009', '010']), '008-010');
  assert.equal(A.calSpec(['5', '6']), '5, 6');
  assert.equal(A.calSpec(['SG-01', 'SG-02', 'BG902']), 'SG-01, SG-02, BG902');
  assert.deepEqual(A.parseSpec(A.calSpec(['008', '009', '010', '020'])).list, ['008', '009', '010', '020'], 'what is written is read back the same');
});
