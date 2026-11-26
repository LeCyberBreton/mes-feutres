/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Many colours: above 30 the legend has its own page (PDF page 2, separate SVG).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');
const m = load();

test('up to 30 colours the legend stays beside the picture, on one page', () => {
  const lay = m.mysLayout(m.mysOptions({ colors: 30 }), 0.7);
  assert.ok(!lay.pal.page2);
});

test('above 30 colours the picture takes page 1 and the legend fits page 2', () => {
  for (const colors of [50, 70, 99]) {
    for (const aspect of [0.6, 1, 1.6]) {
      const o = m.mysOptions({ colors }), lay = m.mysLayout(o, aspect);
      assert.ok(lay.pal.page2);
      assert.ok(lay.box.w <= lay.pw - 2 * o.margin + 1e-6 && lay.box.h <= lay.ph - 2 * o.margin + 1e-6);
      assert.ok(lay.pal.cols * lay.pal.rows >= colors);
      assert.ok(lay.pal.w <= lay.pw - 2 * o.margin && lay.pal.h <= lay.ph - 2 * o.margin, JSON.stringify(lay));
    }
  }
});

test('a page with 50 colours: two-page PDF, SVG of the picture and SVG of the legend', () => {
  const r = m.mysBuild(scene(330, 450, 5), collection(), { preset: 'fast', colors: 50 }), d = r.draw;
  assert.ok(d.two);
  const pdf = Buffer.from(m.mysPdf(d)).toString('latin1');
  assert.match(pdf, /\/Count 2 >>/);
  assert.strictEqual((pdf.match(/\/Type \/Page /g) || []).length, 2);
  const xref = +pdf.match(/startxref\n(\d+)/)[1];
  assert.strictEqual(pdf.slice(xref, xref + 4), 'xref');
  assert.ok(!r.svg.includes('<text'));
  const leg = m.mysSvgLeg(d);
  assert.strictEqual((leg.match(/<rect /g) || []).length, d.rows.length + 1);
  assert.strictEqual(m.mysSvgLeg(m.mysBuild(scene(330, 450, 5), collection(), { preset: 'fast', colors: 10 }).draw), '');
});
