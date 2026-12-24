/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The rows of a project: the marker to use for each colour, the one it replaces, and how sure the choice is.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const RED = 'E8352B', NEAR = 'EC4A2C';
const mk = (key, color, o) => ({ key, color, o: o ? 1 : 0, b: 0 });
/** Makes nearest() answer with the markers given as [marker, distance], and markerByKey() find the markers of the list. */
const markers = list => {
  A.set('nearest', () => list.map(([m, d]) => ({ m, d })));
  A.set('markerByKey', k => (list.map(x => x[0]).find(m => m.key === k) || null));
};
const project = (hexes, m) => ({ id: 'p', m, p: hexes.map(h => (Array.isArray(h) ? h : [h, '', 100, 200])) });

test('each colour gets the nearest marker you still have, with its second choice', () => {
  markers([[mk('a', RED), 1], [mk('b', 'F28C28'), 20]]);
  const [r] = A.pjRows(project([RED]));
  assert.deepEqual([r.use.m.key, r.alt.m.key, r.conf, r.exact, r.pick], ['a', 'b', 'sure', false, false]);
  assert.deepEqual([r.x, r.y], [100, 200]);
});

test('two markers that differ and are almost as close are a hesitation, except for an exact colour read with a finer scale', () => {
  markers([[mk('a', RED), 1], [mk('b', NEAR), 2.2]]);
  assert.equal(A.pjRows(project([RED]))[0].conf, 'close');
  const [r] = A.pjRows(project([RED], A.PJ_MODE.EXACT));
  assert.deepEqual([r.exact, r.conf], [true, 'sure']);
});

test('when the ideal marker is épuisé the next one is used and the ideal one is shown as missing', () => {
  markers([[mk('a', RED, true), 1], [mk('b', NEAR), 3]]);
  const [r] = A.pjRows(project([RED]));
  assert.deepEqual([r.use.m.key, r.miss.m.key], ['b', 'a']);
});

test('a marker chosen by hand is kept and never questioned', () => {
  markers([[mk('a', RED), 1], [mk('b', NEAR), 2]]);
  const [r] = A.pjRows(project([[RED, 'b', 10, 20]]));
  assert.deepEqual([r.use.m.key, r.pick, r.conf, r.alt], ['b', true, 'pick', null]);
});

test('two colours of the page do not claim the same marker when a close one is free', () => {
  markers([[mk('a', RED), 1], [mk('b', NEAR), 2]]);
  assert.deepEqual(A.pjRows(project([RED, RED])).map(r => r.use.m.key), ['a', 'b']);
});

test('nothing in stock gives a row without a marker; a bad colour is skipped', () => {
  markers([[mk('a', RED, true), 1]]);
  const rows = A.pjRows(project([RED, 'nope', RED]));
  assert.equal(rows.length, 2);
  assert.deepEqual([rows[0].use, rows[0].conf], [null, 'none']);
  assert.equal(rows[1].i, 2);
});
