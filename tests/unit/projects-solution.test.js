/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The solution of a page: the painted label map, its place on the page, and the small sum that guards it.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('the solution paints each pixel with the colour of its legend row, and paper where a label has no row', () => {
  const rows = [{ rgb: [10, 20, 30] }, { rgb: [200, 100, 0] }];
  const r = { w: 2, h: 2, k: 0.5, labels: Uint8Array.from([0, 1, 1, 255]), draw: { rows, box: { x: 12, y: 15 } } };
  const s = A.mysSolution(r);
  assert.deepEqual(Array.from(s.rgba), [10, 20, 30, 255, 200, 100, 0, 255, 200, 100, 0, 255, 255, 255, 255, 255]);
  assert.deepEqual([s.w, s.h, s.x, s.y, s.mmw, s.mmh], [2, 2, 12, 15, 1, 1]);
});

test('the picture goes just after the white page and the numbers are taken away', () => {
  const svg = '<svg>\n<defs><g id="d1"/></defs>\n<rect width="210" height="297" fill="#fff"/>\n<path d="M0 0"/><use xlink:href="#d1" x="1" y="2"/><use xlink:href="#d1" x="3" y="4"/>\n</svg>';
  const out = A.paSolMark(svg, '<image/>');
  assert.ok(out.indexOf('fill="#fff"/>\n<image/>') > 0);
  assert.ok(!/<use /.test(out));
  assert.ok(out.includes('<path d="M0 0"/>') && out.includes('<g id="d1"/>'));
  assert.equal(A.paSolMark('<svg></svg>', '<image/>'), '');
});

test('the bare solution loses the frame, the outlines, the zone numbers and the legend numbers, and keeps the picture and the names', () => {
  const svg = '<svg>\n<rect width="210" height="297" fill="#fff"/>\n<image href="x"/>\n' +
    '<g fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">\n<rect x="1" y="1" width="9" height="9"/>\n' +
    '<path stroke-width="0.25" d="M0 0L5 5"/>\n<g stroke-width="0.22"><use xlink:href="#d1"/></g></g>\n' +
    '<g font-family="Helvetica"><rect x="1" fill="#123456"/><text x="1" font-size="3.2" font-weight="bold" fill="#000">12</text>' +
    '<text x="2" font-size="2.1" fill="#000">Rouge 601</text><text x="3" font-size="2.1" font-weight="bold" fill="#000">3 = trait</text></g>\n</svg>';
  const out = A.paSolBare(svg);
  assert.ok(out.includes('<image href="x"/>') && out.includes('fill="#123456"') && out.includes('>Rouge 601</text>'));
  assert.ok(!/<path |<use |stroke="#000"|>12<|3 = trait/.test(out));
  assert.equal(A.paSolBare(''), '');
});

test('the numbers of the zones come back on the solution, black on light colours and white on dark ones', () => {
  const o = { numStroke: 0.22, stroke: 0.25 }, glyphs = A.mysGlyphs(0.16);
  const row = (n, hex) => ({ n, hex, label: 'Martin', nx: 1, ny: 1, nf: 3, sx: 1, sy: 1, sw: 1, sh: 1, lx: 1, ly: 1, lf: 2 });
  const nums = [{ x: 10, y: 20, s: '12' }, { x: 40, y: 20, s: '3', k: 0.75 }, { x: 41.5, y: 20, s: '12', k: 0.75 }, { x: 60, y: 20, s: '4', white: true }];
  const d = { page: { w: 210, h: 297 }, box: { x: 1, y: 1, w: 9, h: 9 }, o, curves: [], nums, glyphs, rows: [row('12', '#101060'), row('3', '#ffee00'), row('4', '#ffffff')] };
  const svg = A.mysSvg(d), sol = A.paSolMark(svg, '<image/>');
  assert.deepEqual(Array.from(A.paSolDigits(svg), x => x.n), ['12', '3', '12', '4']);
  const count = (s, c) => ((s.match(new RegExp('stroke="' + c + '" stroke-width="0.22"[^>]*>(.*?)</g>')) || ['', ''])[1].match(/<use /g) || []).length;
  const out = A.paSolNums(sol, svg);
  assert.deepEqual([count(out, '#fff'), count(out, '#000')], [4, 2]);
  assert.ok(out.endsWith('</svg>') && out.includes('<image/>'));
  assert.equal(count(A.paSolNums(sol, A.mysWhiteSvg(svg, true)), '#000'), 1, 'the hidden numbers of the white zones stay hidden');
  const two = Object.assign({}, d, { two: true }), page = A.mysSvg(two);
  assert.equal(count(A.paSolNums(A.paSolMark(page, '<image/>'), page, A.mysSvgLeg(two)), '#fff'), 4, 'the legend may be on its own page');
});

test('black or white, a number has a contrast of 4.5 or more on every grey', () => {
  for (let v = 0; v < 256; v++) {
    const h = v.toString(16).padStart(2, '0').repeat(3), L = A.lum(h);
    const page = '<path id="d1" d="M0 0L1 9.8"/><use xlink:href="#d1" x="1" y="1"/><rect fill="#' + h + '"/><text x="1">1</text>';
    const white = A.paSolNums('</svg>', page).includes('stroke="#fff"');
    assert.ok((white ? 1.05 / (L + 0.05) : (L + 0.05) / 0.05) >= 4.5, h);
  }
});

test('the sum uses two numbers from 2 to 9, and only the right total opens the solution', () => {
  assert.deepEqual(A.paSolQuiz(() => 0), { a: 2, b: 2 });
  assert.deepEqual(A.paSolQuiz(() => 0.999), { a: 9, b: 9 });
  for (let i = 0; i < 200; i++) { const q = A.paSolQuiz(); assert.ok(q.a >= 2 && q.a <= 9 && q.b >= 2 && q.b <= 9); }
  const q = { a: 3, b: 5 };
  assert.equal(A.paSolRight(q, '8'), true);
  assert.equal(A.paSolRight(q, ' 8 '), true);
  assert.deepEqual(['7', '', '8.0', '08x', null, '3+5'].map(t => A.paSolRight(q, t)), [false, false, false, false, false, false]);
});
