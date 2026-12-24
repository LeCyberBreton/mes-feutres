/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Quoi acheter » : the colours of a project that nothing you own covers, and the sets of the catalogue that would.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); };
const col = key => A.markerByKey(key).color;
/** The colour of a marker of a set that was taken out of the collection. */
const goneCol = key => A.mInfo(A.goneSets().find(s => s.id === key.split(':')[0]), key.split(':')[1]).color;
/** A project of the given colours, read exactly (screenshot) or on a photo, of the given kind of marker. */
const project = (list, o) => Object.assign({ id: 'p', g: 'acrylic', p: list.map((h, i) => [h, '', 100 * i, 100]) }, o);
const exact = list => project(list, { m: 3 });
const plan = p => A.pjBuyPlan(p, A.pjRows(p));
const gone = (...ids) => Object.fromEntries(ids.map(id => [id, { z: 1 }]));

test('a colour counts as covered when a marker you own is « proche » of it on a photo, « très proche » on an exact colour', () => {
  build();
  assert.deepEqual([A.pjOkDist(false), A.pjOkDist(true)], [9, 6]);
  build({ e: gone('fl-164') });
  const far = [goneCol('fl-164:091'), goneCol('fl-164:126')];
  assert.equal(A.pjGaps(A.pjRows(project(far))).length, 0, 'on a photo, 8 away is close enough');
  assert.equal(A.pjGaps(A.pjRows(exact(far))).length, 2, 'on an exact colour, it is not');
  assert.equal(A.pjGaps(A.pjRows(exact([col('gn-360:600')]))).length, 0);
});

test('a marker picked by hand always counts as covering the colour', () => {
  build({ e: gone('fl-164') });
  const p = exact([goneCol('fl-164:091')]); p.p[0][1] = 'gn-360:606';
  assert.equal(A.pjGaps(A.pjRows(p)).length, 0);
});

test('the set to buy is the one of your catalogue that covers the open colours, with the marker for each', () => {
  build({ e: gone('fl-164') });
  const pl = plan(exact([goneCol('fl-164:091'), goneCol('fl-164:126'), col('gn-360:600')]));
  assert.equal(pl.gaps.length, 2);
  assert.deepEqual(pl.picks.map(x => x.set.id), ['fl-164']);
  assert.deepEqual(pl.picks[0].hits.map(h => h.m.key).sort(), ['fl-164:091', 'fl-164:126']);
  assert.ok(pl.picks[0].hits.every(h => h.d < 0.5 && h.m.set.gone));
  assert.deepEqual(pl.left, []);
});

test('only the sets of the kind of the project are proposed: nothing to buy when the project is on another kind', () => {
  build({ e: gone('fl-164') });
  const pl = plan(project([goneCol('fl-164:091'), goneCol('fl-164:126')], { m: 3, g: 'gel' }));
  assert.ok(pl.gaps.length >= 1, 'the gel pens do not cover these colours');
  assert.deepEqual([pl.picks.length, pl.left.length], [0, pl.gaps.length], 'and no set of gel pens was removed: the acrylic set is not proposed');
});

test('a colour that no set of the catalogue is close to is left without an answer', () => {
  build({ e: gone('fl-164') });
  const pl = plan(project(['00FF00']));
  assert.deepEqual([pl.gaps.length, pl.picks.length, pl.left.map(r => r.hex)], [1, 0, ['00FF00']]);
});

test('with several sets to choose from, the ones that cover the most open colours come first, each colour once', () => {
  build({ p: { mine: { b: 'Ma marque', n: 'Marqueurs acryliques' } }, e: Object.assign({ mine1: { p: 'mine', n: 'Mes 3', u: '1-3' } }, gone('gn-360', 'fl-164')), c: { 'mine1:1': '112233', 'mine1:2': '223344', 'mine1:3': '334455' } });
  const far = (from, to) => from.list.map(n => A.mInfo(from, n)).filter(m => m.color && A.nearest(m.color, { pool: 'gone', n: 1000 }).filter(x => x.m.set.id === to.id)[0].d > 7)[0];
  const fl = A.goneSets().find(s => s.id === 'fl-164'), gn = A.goneSets().find(s => s.id === 'gn-360');
  const a = far(fl, gn), b = far(gn, fl);
  assert.ok(a && b, 'there is a colour of each set that the other one does not cover');
  const pl = plan(exact([a.color, b.color, goneCol('fl-164:091')]));
  assert.ok(pl.picks.length <= 3 && pl.picks.length >= 2);
  const seen = pl.picks.flatMap(x => x.hits.map(h => h.r.i));
  assert.equal(new Set(seen).size, seen.length, 'a colour is counted for one set only');
  assert.deepEqual(pl.left, []);
});
