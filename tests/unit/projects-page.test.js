/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file A project made from a « Page A4 à colorier »: its numbered palette, its « Lecture des couleurs » card, and how files reach a phone.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const mk = (key, color) => ({ key, color, o: 0, b: 0, num: key, set: { product: { kind: 'alcohol', brand: 'B' } } });
const page = list => ({ id: 'p', a: 1, m: A.PJ_MODE.EXACT, p: list });

test('the colours of a page keep their number, also with the "#rrggbb" written by version 2.14 and earlier', () => {
  const a = mk('a', 'E8352B'), b = mk('b', '2E9E4F');
  A.set('nearest', () => [{ m: a, d: 0 }, { m: b, d: 30 }]);
  A.set('markerByKey', k => ({ a, b })[k] || null);
  const rows = A.pjRows(page([['#e8352b', 'a', null, null, 1], ['2E9E4F', 'b', null, null, 2]]));
  assert.deepEqual(rows.map(r => [r.hex, r.n, r.use.m.key, r.pick]), [['E8352B', 1, 'a', true], ['2E9E4F', 2, 'b', true]]);
  assert.equal(A.pjRows({ id: 'q', p: [['E8352B', '', 10, 20]] })[0].n, 0);
});

test('a removed colour does not renumber the others', () => {
  A.set('markerByKey', () => null);
  A.set('nearest', () => []);
  assert.deepEqual(A.pjRows(page([['E8352B', '', null, null, 3]])).map(r => r.n), [3]);
});

test('the « Lecture des couleurs » card of a page shows its numbered palette, never the photo controls', () => {
  A.set('ccs', () => '');
  const L = { props: { rdOpen: true } }, p = page([['#E8352B', 'a', null, null, 1], ['F4D03F', 'b', null, null, 2], ['bad', '', null, null, 3]]);
  const html = A.pjReadHTML(p, L);
  assert.match(html, /Palette du coloriage · 2 couleurs/);
  assert.equal((html.match(/class="pa-key"/g) || []).length, 2);
  assert.ok(!/pjsrc|pjwb|disabled/.test(html));
  assert.ok(!/pa-key/.test(A.pjReadHTML(p, { props: {} })));
});

test('only an iPhone or an iPad puts the share sheet before the download', () => {
  const ios = ['Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)', 'Mozilla/5.0 (iPad; CPU OS 16_0 like Mac OS X)'];
  ios.forEach(userAgent => assert.equal(A.dlShareFirst({ userAgent }), true));
  assert.equal(A.dlShareFirst({ userAgent: 'Mozilla/5.0 (Macintosh)', platform: 'MacIntel', maxTouchPoints: 5 }), true);
  assert.equal(A.dlShareFirst({ userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/120 Mobile', maxTouchPoints: 5 }), false);
  assert.equal(A.dlShareFirst({ userAgent: 'Mozilla/5.0 (Macintosh)', platform: 'MacIntel', maxTouchPoints: 0 }), false);
  assert.equal(A.dlShareFirst(null), false);
});
