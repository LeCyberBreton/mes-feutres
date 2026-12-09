/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Tone of the lines: the frame, outlines and digits change colour in the SVG and the PDF of a
 * finished page, without moving a byte of the PDF, and the legend stays black.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

const r = m.mysBuild(scene(330, 450, 3), collection(), { preset: 'fast', colors: 10 });
const latin = (b) => Buffer.from(b).toString('latin1');

test('a new page is black, with its outline group marked and a fixed-width colour in the PDF', () => {
  assert.strictEqual(m.mysToneOf(r.svg), '#000000');
  assert.ok(latin(m.mysPdf(r.draw)).includes('0.000 0.000 0.000 RG 0 g'));
  assert.strictEqual(m.mysToneRG('#b8a07e'), '0.722 0.627 0.494 RG');
  assert.strictEqual(m.mysToneRG('#B8A07E').length, 20);
  assert.strictEqual(m.mysToneRG('#ffffff'), '1.000 1.000 1.000 RG');
});

test('the SVG takes the tone for its lines and digits, the legend stays black, and the tone can change again', () => {
  const a = m.mysToneSvg(r.svg, '#B8A07E');
  assert.strictEqual(m.mysToneOf(a), '#b8a07e');
  assert.strictEqual(a.length, r.svg.length + 3);
  assert.ok(/<g font-family="[^"]*" stroke="#000"/.test(a), 'legend group stays black');
  assert.ok(/<text [^>]*fill="#000"/.test(a), 'legend texts stay black');
  const b = m.mysToneSvg(a, '#666666');
  assert.strictEqual(m.mysToneOf(b), '#666666');
  assert.strictEqual(m.mysToneSvg(b, '#000000'), m.mysToneSvg(r.svg, '#000000'));
});

test('a colour that is not one leaves the SVG and the PDF as they are', () => {
  const pdf = m.mysPdf(r.draw);
  for (const bad of ['', 'red', '#12345', '#12345g', null]) {
    assert.strictEqual(m.mysToneSvg(r.svg, bad), r.svg);
    assert.strictEqual(m.mysTonePdf(pdf, bad), pdf);
  }
});

test('the PDF changes tone in a copy of the same length, so its offsets still hold, and back to black', () => {
  const pdf = m.mysPdf(r.draw), t = m.mysTonePdf(pdf, '#8a7352'), s = latin(t);
  assert.notStrictEqual(t, pdf);
  assert.strictEqual(t.length, pdf.length);
  assert.ok(latin(pdf).includes('0.000 0.000 0.000 RG'), 'the original is not touched');
  assert.ok(s.includes('0.541 0.451 0.322 RG 0 g') && !s.includes('0.000 0.000 0.000 RG'));
  assert.ok(s.includes('0 G '), 'black again before the legend');
  const start = Number(/startxref\n(\d+)\n/.exec(s)[1]);
  assert.ok(s.startsWith('xref', start));
  assert.deepStrictEqual(Array.from(m.mysTonePdf(t, '#000000')), Array.from(pdf));
});

test('a two-page PDF (legend on page 2) changes tone on both pages, the legend still black', () => {
  const big = m.mysBuild(scene(420, 594, 5), collection(), { preset: 'fast', colors: 50 });
  assert.ok(big.draw.two);
  const s = latin(m.mysTonePdf(m.mysPdf(big.draw), '#999999'));
  assert.strictEqual((s.match(/0\.600 0\.600 0\.600 RG/g) || []).length, 2);
  assert.strictEqual((s.match(/0 G /g) || []).length, 2);
});

test('a PDF from before 2.35 (black written as « 0 G 0 g ») cannot change tone', () => {
  const old = Uint8Array.from(latin(m.mysPdf(r.draw)).replace('0.000 0.000 0.000 RG 0 g', '0 G 0 g'), (c) => c.charCodeAt(0) & 255);
  assert.strictEqual(m.mysTonePdf(old, '#999999'), old);
  assert.ok(!m.mysToneCan(old) && m.mysToneCan(m.mysPdf(r.draw)) && !m.mysToneCan(null));
  assert.strictEqual(m.mysToneOf('<svg><g fill="none" stroke="#000"></g></svg>'), '');
});
