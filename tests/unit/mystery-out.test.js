/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Output tests: number formatting, relative path data, digit font, XML escaping.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { rng } = require('./mystery/scene');
const m = load();

test('mysFmt writes short decimals from hundredths', () => {
  const cases = [[0, '0'], [5, '.05'], [50, '.5'], [100, '1'], [105, '1.05'], [1250, '12.5'],
    [-5, '-.05'], [-300, '-3'], [-250, '-2.5'], [99999, '999.99'], [-1, '-.01']];
  for (const [n, s] of cases) assert.strictEqual(m.mysFmt(n), s, String(n));
});

/**
 * Read back SVG path data made of "M x y c ..." (relative cubics) into absolute points.
 * @param {string} d path data
 * @returns {number[]} absolute x, y pairs of every point (start, then 3 per segment)
 */
function parse(d) {
  const nums = d.replace(/^M/, '').replace(/z$/, '').split('c');
  const first = nums[0].trim().split(/\s+/).map(Number);
  const rest = nums[1].match(/-?\d*\.?\d+/g).map(Number);
  const out = first.slice();
  let x = first[0], y = first[1];
  for (let i = 0; i < rest.length; i += 6) {
    for (let j = 0; j < 6; j += 2) out.push(x + rest[i + j], y + rest[i + j + 1]);
    x += rest[i + 4];
    y += rest[i + 5];
  }
  return out;
}

test('path data reads back to the rounded input, with no drift along the path', () => {
  const r = rng(8), c = new Float32Array(2 + 6 * 300);
  let x = 50, y = 80;
  c[0] = x; c[1] = y;
  for (let i = 2; i < c.length; i += 6) {
    for (let j = 0; j < 6; j += 2) { c[i + j] = x + (r() - 0.5) * 3 + j; c[i + j + 1] = y + (r() - 0.5) * 3; }
    x = c[i + 4]; y = c[i + 5];
  }
  const d = m.mysPathD(c, false), back = parse(d);
  assert.strictEqual(back.length, 2 + 6 * 300);
  const last = back.length - 2;
  assert.ok(Math.abs(back[last] - c[c.length - 2]) < 0.0051 && Math.abs(back[last + 1] - c[c.length - 1]) < 0.0051);
  back.forEach((v, i) => assert.ok(Math.abs(v - c[i]) < 0.0051 || i > 1 && Math.abs(v - c[i]) < 0.0101, i + ''));
  assert.ok(d.length < 300 * 28, 'path data too long: ' + d.length);
  assert.ok(m.mysPathD(c, true).endsWith('z'));
});

test('digit font: ten digits, strokes inside the 6 x 10 box, definitions for <use>', () => {
  const u = 0.24, g = m.mysGlyphs(u);
  assert.strictEqual(Object.keys(g.polys).length, 10);
  for (const [k, lines] of Object.entries(g.polys)) {
    assert.ok(lines.length >= 1 && lines.every((l) => l.length >= 3), 'digit ' + k);
    for (const l of lines) {
      for (const p of l) assert.ok(p[0] >= -1e-9 && p[0] <= 6 * u + 1e-9 && p[1] >= -1e-9 && p[1] <= 10 * u + 1e-9, k);
    }
    assert.ok(g.defs.includes('<path id="d' + k + '" d="M'), 'definition ' + k);
  }
  assert.ok(Math.abs(g.adv - 7 * u) < 1e-12);
  const nine = g.polys['9'][0], six = g.polys['6'][0];
  assert.ok(Math.abs(nine[0][0] - (6 * u - six[0][0])) < 1e-9, '9 is 6 turned by 180 degrees');
});

test('XML escaping and PDF text escaping', () => {
  assert.strictEqual(m.mysEsc('a<b>&"c"'), 'a&lt;b&gt;&amp;&quot;c&quot;');
  assert.strictEqual(m.mysPdfText('Rouge (n°1) \\ é€'), '(Rouge \\(n°1\\) \\\\ é?)');
});
test('layout: the legend goes where it leaves the largest picture, never over it', () => {
  const o = m.mysOptions({ preset: 'precise', colors: 30 });
  const wide = m.mysLayout(o, 2.2), tall = m.mysLayout(o, 0.45), square = m.mysLayout(o, 1);
  assert.ok(wide.land && !wide.pal.side, 'a wide photo: landscape, legend under it');
  assert.ok(!tall.land && tall.pal.side, 'a tall photo: portrait, legend beside it');
  assert.ok(square.box.w * square.box.h > 380 * 100, 'a square photo gets more than 380 cm2');
  for (const L of [wide, tall, square, m.mysLayout(m.mysOptions({ orient: 'land', colors: 30 }), 0.7)]) {
    const rows = m.mysLegend(L, Array.from({ length: 30 }, (_, i) => ({ hex: '#000000', rgb: [0, 0, 0],
      name: 'GuangNa ' + (600 + i) })), o);
    const b = L.box;
    rows.forEach((r) => {
      assert.ok(r.sx + r.sw + 14 <= L.pw && r.sy + r.sh <= L.ph - 4, 'inside the page');
      const over = r.sx < b.x + b.w && r.sx + r.sw > b.x && r.sy < b.y + b.h && r.sy + r.sh > b.y;
      assert.ok(!over, 'not over the picture');
    });
    assert.strictEqual(new Set(rows.map((r) => r.nx + ',' + r.ny)).size, 30, 'one cell each');
  }
});
