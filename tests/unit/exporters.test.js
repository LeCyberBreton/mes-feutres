/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Files the person takes away: the CSV table and the printable PDF colour chart.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const setup = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); };
const latin1 = u8 => Array.from(u8, c => String.fromCharCode(c)).join('');

test('the CSV starts with a byte-order mark, has one header and one row per marker, and ends with a newline', () => {
  setup({ s: { 'gn-360:600': [2, 0, 0] } });
  const set = A.M.smap['gn-360'], csv = A.csvText([set]), lines = csv.split('\r\n');
  assert.equal(csv[0], '\uFEFF');
  assert.equal(lines.length, 360 + 2);
  assert.equal(lines[lines.length - 1], '');
  assert.match(lines[0], /Marque;Produit;Coffret;Numéro;Couleur \(code\);Nom de la couleur;En réserve;Épuisé;À acheter;Favori;Note/);
  assert.match(lines[1], /^GuangNa;Marqueurs acryliques;360 couleurs;600;#[0-9A-F]{6};[^;]+;2;non;non;non;$/);
});

test('English uses commas; text starting like a formula cannot run in a spreadsheet; quotes are doubled', () => {
  const E = load({ language: 'en-US' });
  E.set('S', E.norm({ m: { 'gn-360:600': { n: 'say "hi", ok' }, 'gn-360:601': { n: '=1+1' } } })); E.set('M', E.buildModel());
  const lines = E.csvText([E.M.smap['gn-360']]).split('\r\n');
  assert.match(lines[0], /^\uFEFFBrand,Product,/);
  assert.match(lines[1], /,"say ""hi"", ok"$/);
  assert.match(lines[2], /,'=1\+1$/);
});

test('exportSets lists the sets to export, one set or all of them', () => {
  setup();
  assert.equal(A.exportSets({ props: {} }).length, 16);         // 6 sets + the 10 packs of the High Gloss pens
  assert.deepEqual(A.exportSets({ props: { sid: 'fl-164' } }).map(s => s.id), ['fl-164']);
  assert.equal(A.exportSets({ props: { sid: 'fl-164', all: true } }).length, 16);
});

test('PDF text helpers: escaping, accents, widths and truncation', () => {
  assert.equal(A.pdfStr('a(b)c\\d'), 'a\\(b\\)c\\\\d');
  assert.equal(A.pdfStr('é'), '\\351');
  assert.equal(A.pdfStr('€'), '\\200');
  assert.equal(A.pdfStr('日'), '?');
  assert.equal(A.pdfCode('\n'), 32);
  assert.ok(A.pdfWidth('Hello', 10) > A.pdfWidth('Hell', 10));
  assert.equal(A.pdfFit('short', 10, 500), 'short');
  const cut = A.pdfFit('a very long marker name that cannot fit', 10, 60);
  assert.ok(cut.endsWith('...') && A.pdfWidth(cut, 10) <= 60 + 1e-9);
});

test('pdfBuild writes a valid file: header, objects at the offsets of the xref table, trailer', () => {
  const pdf = latin1(A.pdfBuild([['BT /F1 12 Tf 10 10 Td (Hi) Tj ET'], ['q Q']], 'Test (1)')), lines = pdf.split('\n');
  assert.equal(lines[0], '%PDF-1.4');
  assert.ok(pdf.endsWith('%%EOF\n'));
  assert.match(pdf, /\/Count 2/);
  const x = pdf.indexOf('xref\n'), n = +/^0 (\d+)/.exec(pdf.slice(x + 5))[1], rows = pdf.slice(x).split('\n').slice(2, 2 + n);
  assert.equal(+/startxref\n(\d+)/.exec(pdf)[1], x);
  rows.slice(1).forEach((r, i) => assert.equal(pdf.slice(+r.slice(0, 10), +r.slice(0, 10) + String(i + 1).length + 6), (i + 1) + ' 0 obj'));
  assert.match(pdf, /\/Title \(Test \\\(1\\\)\)/);
});

test('pdfChart draws every set of the chart over as many pages as needed', () => {
  setup({ s: { 'gn-360:600': [0, 1, 0] } });
  const sets = [A.M.smap['gn-360'], A.M.smap['fl-164']], pdf = latin1(A.pdfChart(sets, { mark: true }));
  assert.ok(pdf.startsWith('%PDF-1.4'));
  assert.ok(+/\/Count (\d+)/.exec(pdf)[1] >= 2);
  assert.ok(pdf.includes('Mon nuancier') && pdf.includes('= feutre \\351puis\\351'));
  assert.ok(A.pdfChart(sets, { mark: false }).length < A.pdfChart(sets, { mark: true }).length + 2000);
});
