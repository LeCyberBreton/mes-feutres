/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Numbers of the white zones: written apart, hidden and shown again in the SVG and the PDF
 * without moving a byte of the PDF.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

const r = m.mysBuild(scene(330, 450, 3), collection(), { preset: 'fast', colors: 10 });
const d = Object.assign({}, r.draw, { nums: r.draw.nums.map((n, i) => Object.assign({}, n, { white: i < 3 })) });
const latin = (b) => Buffer.from(b).toString('latin1');

test('the paper and white markers are white, pale colours are not', () => {
  const lab = (h) => ({ lab: m.mysLab(...m.mysHexRgb(h)) });
  for (const h of ['#ffffff', '#fefefe', '#fefefc']) assert.ok(m.mysIsWhite(lab(h)), h);
  for (const h of ['#edf2f5', '#ffffd8', '#fbffe4', '#f0eeed', '#000000']) assert.ok(!m.mysIsWhite(lab(h)), h);
  assert.ok(m.mysIsWhite({ paper: true }) && !m.mysIsWhite(null));
});

test('the SVG hides and shows the white numbers; the solution still drops every line', () => {
  const svg = m.mysSvg(d), off = m.mysWhiteSvg(svg, true);
  assert.ok(off.includes('<g class="mys-wn" display="none"'));
  assert.strictEqual(m.mysWhiteSvg(off, true), off);
  assert.strictEqual(m.mysWhiteSvg(off, false), svg);
  assert.strictEqual((svg.match(/<use /g) || []).length, (m.mysSvg(r.draw).match(/<use /g) || []).length);
});

test('the PDF hides and shows them at the same length, in any tone', () => {
  const pdf = m.mysPdf(d), off = m.mysWhitePdf(pdf, true);
  assert.strictEqual(off.length, pdf.length);
  const block = (s) => /%mys-wn\n([\s\S]*?)%mys-nw\n/.exec(s)[1];
  assert.ok(/ S/.test(block(latin(pdf))) && !/ S/.test(block(latin(off))));
  assert.strictEqual(latin(off).replace(block(latin(off)), ''), latin(pdf).replace(block(latin(pdf)), ''));
  assert.deepStrictEqual(Array.from(m.mysWhitePdf(off, false)), Array.from(pdf));
  assert.strictEqual(m.mysWhitePdf(m.mysTonePdf(pdf, '#999999'), true).length, pdf.length);
});

test('a page without white zones has no such group and stays as it is', () => {
  const plain = Object.assign({}, r.draw, { nums: r.draw.nums.map((n) => Object.assign({}, n, { white: false })) });
  const svg = m.mysSvg(plain), pdf = m.mysPdf(plain);
  assert.ok(!svg.includes('mys-wn') && !latin(pdf).includes('%mys-'));
  assert.strictEqual(m.mysWhitePdf(pdf, true), pdf);
});
