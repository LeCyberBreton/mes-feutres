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

test('the sum uses two numbers from 2 to 9, and only the right total opens the solution', () => {
  assert.deepEqual(A.paSolQuiz(() => 0), { a: 2, b: 2 });
  assert.deepEqual(A.paSolQuiz(() => 0.999), { a: 9, b: 9 });
  for (let i = 0; i < 200; i++) { const q = A.paSolQuiz(); assert.ok(q.a >= 2 && q.a <= 9 && q.b >= 2 && q.b <= 9); }
  const q = { a: 3, b: 5 };
  assert.equal(A.paSolRight(q, '8'), true);
  assert.equal(A.paSolRight(q, ' 8 '), true);
  assert.deepEqual(['7', '', '8.0', '08x', null, '3+5'].map(t => A.paSolRight(q, t)), [false, false, false, false, false, false]);
});
