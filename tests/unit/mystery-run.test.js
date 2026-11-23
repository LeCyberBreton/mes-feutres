/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file End-to-end tests: size, exact frame, digit clearance, SVG/PDF validity, async path.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();
const over = { preset: 'fast', colors: 12 };
const r = m.mysBuild(scene(330, 450, 3), collection(), over), d = r.draw, b = d.box;

/**
 * Sample every curve of the page model finely (about every 0.25 mm).
 * @returns {number[][]} points in mm
 */
function samples() {
  const out = [];
  for (const cv of d.curves) {
    let x = cv.c[0], y = cv.c[1];
    for (let i = 2; i < cv.c.length; i += 6) {
      const seg = Float64Array.from([x, y, ...cv.c.slice(i, i + 6)]);
      const n = Math.ceil(Math.hypot(cv.c[i + 4] - x, cv.c[i + 5] - y) / 0.25) + 2;
      for (let k = 0; k <= n; k++) out.push(m.mysBez(seg, 0, k / n));
      x = cv.c[i + 4]; y = cv.c[i + 5];
    }
  }
  return out;
}
test('result: every zone numbered, palette consistent, SVG far below 300 KB', () => {
  const s = r.stats;
  assert.strictEqual(s.unnumbered, 0);
  assert.ok(s.zones >= 3 && s.numbered === s.zones, JSON.stringify(s));
  assert.ok(s.svgBytes < 300000);
  assert.ok(s.colors === r.palette.length && s.colors <= 12);
  assert.ok(m.mysStages().every((k) => typeof s.ms[k] === 'number'));
  assert.ok(d.nums.every((n) => Number(n.s) >= 1 && Number(n.s) <= s.colors));
});

test('frame: exact rectangle, chain ends on the frame are exact, no curve leaves it', () => {
  assert.ok(r.svg.includes('<rect x="5" y="5" width="165" height="' + m.mysFmt(Math.round(b.h * 100)) + '"'));
  assert.ok(r.svg.includes('stroke-linejoin="miter"/>'));
  const lines = [b.x, b.x + b.w], hs = [b.y, b.y + b.h];
  let onFrame = 0;
  for (const cv of d.curves) {
    for (const [x, y] of [[cv.c[0], cv.c[1]], [cv.c[cv.c.length - 2], cv.c[cv.c.length - 1]]]) {
      const dist = Math.min(...lines.map((l) => Math.abs(x - l)), ...hs.map((l) => Math.abs(y - l)));
      assert.ok(dist < 1e-3 || dist > 0.2, 'end ' + x + ',' + y + ' is ' + dist + ' mm from the frame');
      if (dist < 1e-3) onFrame++;
    }
  }
  assert.ok(onFrame >= 2, 'no chain reaches the frame');
  for (const [x, y] of samples()) {
    assert.ok(x > b.x - 0.01 && x < b.x + b.w + 0.01 && y > b.y - 0.01 && y < b.y + b.h + 0.01, x + ',' + y);
  }
});

test('digit clearance: no line enters a number box (plus 0.1 mm)', () => {
  const pts = samples();
  for (const n of d.nums) {
    const nd = m.mysNeed(d.o, n.s.length), pad = 0.1;
    const hit = pts.find((p) => p[0] > n.x - pad && p[0] < n.x + nd.w + pad && p[1] > n.y - pad && p[1] < n.y + nd.h + pad);
    assert.ok(!hit, 'number ' + n.s + ' at ' + n.x.toFixed(1) + ',' + n.y.toFixed(1) + ' touched by a line');
  }
});

test('SVG is well formed and contains one <use> per digit', () => {
  const stack = [];
  for (const t of r.svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g)) {
    if (t[4] === '/') continue;
    if (t[1] === '/') assert.strictEqual(stack.pop(), t[2]);
    else stack.push(t[2]);
  }
  assert.strictEqual(stack.length, 0);
  const uses = (r.svg.match(/<use /g) || []).length;
  assert.strictEqual(uses, d.nums.reduce((s, n) => s + n.s.length, 0));
  assert.ok(r.svg.includes('width="210mm" height="297mm" viewBox="0 0 210 297"'));
});

test('PDF: header, objects at their xref offsets, stream length, trailer', () => {
  const buf = Buffer.from(m.mysPdf(d)), s = buf.toString('latin1');
  assert.ok(s.startsWith('%PDF-1.4') && s.endsWith('%%EOF\n'));
  const start = Number(/startxref\n(\d+)\n/.exec(s)[1]);
  assert.ok(s.startsWith('xref', start));
  const entries = [...s.slice(start).matchAll(/^(\d{10}) \d{5} n $/gm)];
  assert.strictEqual(entries.length, 6);
  entries.forEach((e, i) => assert.ok(s.startsWith((i + 1) + ' 0 obj', Number(e[1])), 'object ' + (i + 1)));
  const len = Number(/\/Length (\d+) >>\nstream\n/.exec(s)[1]);
  const body = s.slice(s.indexOf('stream\n') + 7, s.indexOf('\nendstream'));
  assert.strictEqual(body.length, len);
  assert.ok(/MediaBox \[0 0 595\.28 841\.89\]/.test(s));
});

test('same input, same output; empty collection is refused', () => {
  const again = m.mysBuild(scene(330, 450, 3), collection(), over);
  assert.strictEqual(again.svg, r.svg);
  assert.throws(() => m.mysBuild(scene(40, 40, 1), [{ hex: 'nope' }], over), /no valid colour/);
});