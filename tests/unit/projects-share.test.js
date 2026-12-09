/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Partager en image »: the file name of the picture and its lines (number, colour, marker, set).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
A.set('S', A.norm({}));
A.set('M', A.buildModel());

test('the file name keeps letters and digits of the project, without accents', () => {
  assert.equal(A.pjShareName({ id: 'a', n: 'Forêt d’automne — page 3 !' }), 'mes-feutres-foret-d-automne-page-3.png');
  assert.equal(A.pjShareName({ id: 'b', n: '★★★' }), 'mes-feutres-projet.png');
  assert.ok(A.pjShareName({ id: 'c', n: 'x'.repeat(200) }).length <= 'mes-feutres-.png'.length + 40);
});

test('a line tells the number, the marker and its set; a page project has no colour read', () => {
  const num = A.M.smap['gn-360'].list[0], m = A.markerByKey('gn-360:' + num);
  const rows = [{ n: 4, hex: 'AABBCC', use: { m }, dn: true }, { n: 0, hex: '112233', use: null }];
  const [a, b] = A.pjShareLines({ a: 1 }, rows);
  assert.deepEqual([a.no, a.hex, a.dn, a.name], ['4', '', true, 'GuangNa ' + num]);
  assert.match(a.sub, /360/);
  assert.equal(b.no, '2');
  assert.equal(A.pjShareLines({}, rows)[0].hex, 'AABBCC');
  assert.equal(b.name, 'Aucun feutre assez proche');
});
