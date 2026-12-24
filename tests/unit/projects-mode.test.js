/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading modes of a project (automatic, none, white by hand, exact): which colour each one keeps, and reading again.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const S = require('./synth');
const A = load();
const HEXES = ['E8352B', 'F4D03F', '2E9E4F', '3F7FD9', '7E57C2', '8D5B3A'];
const canvas = img => ({ width: img.width, height: img.height, getContext: () => ({ getImageData: () => img }) });
const photo = () => S.photo({ w: 400, h: 200, paper: [240, 236, 225], sw: S.grid(HEXES, 3, { x0: 80, y0: 50, dx: 120, dy: 90, r: 26 }), cast: [1, 0.88, 0.7], shade: 0.3, noise: 2, seed: 5 });
const digital = () => S.digital({ w: 400, h: 200, bg: [255, 255, 255], sw: S.grid(HEXES, 3, { x0: 80, y0: 50, dx: 120, dy: 90, r: 26 }) });

test('a project without a mode was read with the automatic white balance; bad values count as automatic', () => {
  assert.deepEqual([{}, { m: 0 }, { m: 4 }, { m: 'x' }, null, { m: -1 }].map(A.pjMode), [0, 0, 0, 0, 0, 0]);
  assert.deepEqual([1, 2, 3].map(m => A.pjMode({ m })), [1, 2, 3]);
});

test('each mode keeps its own colour: corrected, as photographed, white by hand, exact', () => {
  const sm = { hex: '3F7FD9', raw: '3B6FA3' }, M = A.PJ_MODE;
  assert.equal(A.pjHexFor(sm, M.AUTO), '3F7FD9');
  assert.equal(A.pjHexFor(sm, M.NONE), '3B6FA3');
  assert.equal(A.pjHexFor(sm, M.EXACT), '3B6FA3');
  assert.equal(A.pjHexFor(sm, M.HAND, 'F0E0C0'), A.whiteBalance('3B6FA3', 'F0E0C0'));
  assert.equal(A.pjHexFor(sm, M.HAND, ''), '3F7FD9');
});

test('the picture can be read again only while it is in memory and belongs to the project', () => {
  A.PJ.id = 'a'; A.PJ.cv = null;
  assert.equal(A.pjCanRead({ id: 'a' }), false);
  A.PJ.cv = canvas(photo());
  assert.equal(A.pjCanRead({ id: 'a' }), true);
  assert.equal(A.pjCanRead({ id: 'b' }), false);
  assert.equal(A.pjCanRead(null), false);
});

test('the first reading of a screenshot is exact, of a photograph is not, of a blank page finds nothing', () => {
  const dg = A.pjFirstRead(canvas(digital())), ph = A.pjFirstRead(canvas(photo())), blank = A.pjFirstRead(canvas(S.flat(400, 200, [255, 255, 255])));
  assert.deepEqual([dg.exact, dg.det.swatches.map(s => s.hex)], [true, HEXES]);
  assert.deepEqual([ph.exact, ph.det.swatches.length], [false, 6]);
  assert.deepEqual([blank.exact, blank.det.swatches.length], [true, 0]);
});

test('reading again keeps the places and changes the colours with the mode; hand-picked markers keep their key', () => {
  const M = A.PJ_MODE, cv = canvas(photo());
  Object.assign(A.PJ, { id: 'p', cv, det: null, dex: null });
  const det = A.pjDetFor(M.AUTO), s = det.swatches[0], p = { id: 'p', p: [[s.hex, '', Math.round(s.x * 1000), Math.round(s.y * 1000)], ['112233', 'gn-360:600', null, null], ['ABCDEF', 'K', Math.round(s.x * 1000), Math.round(s.y * 1000)]] };
  const none = A.pjReread(p, M.NONE, ''), hand = A.pjReread(p, M.HAND, 'F0E0C0'), auto = A.pjReread(p, M.AUTO, '');
  assert.equal(none[0][0], s.raw);
  assert.notEqual(none[0][0], auto[0][0]);
  assert.equal(hand[0][0], A.whiteBalance(s.raw, 'F0E0C0'));
  assert.deepEqual(none[1], p.p[1]);
  assert.equal(none[2][1], 'K');
  assert.deepEqual([none[0][2], none[0][3]], [p.p[0][2], p.p[0][3]]);
});

test('without the picture, reading again returns the colours as they are', () => {
  Object.assign(A.PJ, { id: 'q', cv: null, det: null, dex: null });
  const p = { id: 'q', p: [['3F7FD9', '', 100, 200]] };
  assert.deepEqual(A.pjReread(p, A.PJ_MODE.NONE, ''), p.p);
});

test('the paper is told from a colour: by the corrected white in a photo, by the page colour on a screenshot', () => {
  assert.equal(A.pjIsPaper({ hex: 'FDFDFD', raw: 'D0C0A0' }, { exact: false }), true);
  assert.equal(A.pjIsPaper({ hex: 'F4D03F', raw: 'F4D03F' }, { exact: false }), false);
  assert.equal(A.pjIsPaper({ hex: 'F6F2E6', raw: 'F6F2E6' }, { exact: true, paper: 'F6F2E6' }), true);
  assert.equal(A.pjIsPaper({ hex: 'F4D03F', raw: 'F4D03F' }, { exact: true, paper: 'F6F2E6' }), false);
});
