/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Stained glass and precise modes: vivid colours, leads as zones, smaller numbers.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { collection } = require('./mystery/scene');
const m = load();

/**
 * A dull 160 x 160 "stained glass": a grid of 5 x 5 coloured cells behind black leads 4 px wide,
 * seen under a grey lamp (white at 200, black at 30), with one small cell in a corner.
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function dull() {
  const w = 160, h = 160, rgb = new Uint8ClampedArray(w * h * 3);
  const cols = [[200, 60, 60], [60, 110, 200], [200, 190, 70], [70, 170, 90], [190, 120, 170]];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const lead = x % 32 < 4 || y % 32 < 4 || (x > 140 && x < 144 && y > 140);
      const c = lead ? [0, 0, 0] : cols[(Math.floor(x / 32) + 2 * Math.floor(y / 32)) % 5];
      rgb.set(c.map((v) => 30 + (v * 170) / 255), (y * w + x) * 3);
    }
  }
  return { w, h, rgb };
}
const opts = { preset: 'lead', pxPerMm: 2, colors: 6, minColors: 3 };

test('vivid: levels go back to 0..255 and colours move away from grey; 0 keeps the photo', () => {
  const g = dull(), v = m.mysVivid(g.rgb, 1.4);
  assert.ok(Math.max(...v) === 255 && Math.min(...v) === 0);
  const i = (40 * 160 + 40) * 3, sat = (a) => Math.max(a[i], a[i + 1], a[i + 2]) -
    Math.min(a[i], a[i + 1], a[i + 2]);
  assert.ok(sat(v) > sat(g.rgb) * 1.5);
  assert.deepStrictEqual(Array.from(m.mysVivid(g.rgb, 0)), Array.from(g.rgb));
});
test('scales: one size by default, three down to digitMinMm when set', () => {
  assert.deepStrictEqual(m.mysScales(m.mysOptions({})), [1]);
  const s = m.mysScales(m.mysOptions({ preset: 'lead' }));
  assert.strictEqual(s.length, 3);
  assert.ok(Math.abs(s[2] - 1.1 / 1.6) < 1e-9);
});
test('lead mode: the leads are outlined, never filled, and take the darkest marker', () => {
  const cat = m.mysCatalog(collection()), pen = cat[m.mysPen(cat)];
  const r = m.mysBuild(dull(), collection(), Object.assign({ penNote: 'no number' }, opts));
  assert.ok(!r.svg.includes('fill-rule') && !/ f\*/.test(m.mysPdfContent(r.draw)));
  assert.ok(cat.every((c) => c.lab[0] >= pen.lab[0]));
  const last = r.palette[r.palette.length - 1], row = r.draw.rows[r.draw.rows.length - 1];
  assert.strictEqual(last.hex, pen.hex);
  assert.strictEqual(row.note, '= no number');
  assert.ok(r.svg.includes('no number'));
  assert.strictEqual(r.stats.unnumbered, 0);
  assert.ok(r.stats.zones >= 21, 'the 25 cells (less the corner speck) and the lead network');
});
test('the cells stay apart and the leads keep their own outline', () => {
  const st = m.mysStart(dull(), collection(), opts);
  m.mysStages().forEach((n) => m.mysRun(st, n));
  const z = st.zones, at = (x, y) => z.zid[y * 160 + x];
  assert.notStrictEqual(at(16, 16), at(48, 16));
  assert.strictEqual(z.lab[at(33, 16)], st.pen, 'the lead between two cells is a zone of the pen');
  assert.ok(z.lab[at(16, 16)] !== st.pen);
});
test('precise: finer than fine, no ink, every zone numbered', () => {
  const o = m.mysOptions({ preset: 'precise' }), f = m.mysOptions({ preset: 'fine' });
  assert.ok(o.minAreaMm2 < f.minAreaMm2 && o.digitMinMm < o.digitMm && !o.ink && !o.vivid);
  const r = m.mysBuild(dull(), collection(), { preset: 'precise', colors: 6, minColors: 3 });
  assert.strictEqual(r.stats.unnumbered, 0);
  assert.ok(r.stats.zones >= 25);
});
test('small numbers: a scaled number is drawn with a matrix in the SVG and fits its zone', () => {
  const r = m.mysBuild(dull(), collection(), Object.assign({}, opts, { digitMm: 40, digitMinMm: 16 }));
  const small = r.draw.nums.filter((n) => n.k < 1);
  assert.ok(small.length > 0);
  assert.ok(r.svg.includes('transform="matrix('));
});
test('chroma weight: a small saturated area wins a palette slot over one more grey', () => {
  const w = 100, h = 100, rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    const x = i % w, red = x < 3 && Math.floor(i / w) < 20;
    const g = 50 + 50 * Math.floor(x / 25);
    rgb.set(red ? [220, 20, 20] : [g, g, g], i * 3);
  }
  const st = (cw) => {
    const s = m.mysStart({ w, h, rgb }, collection(), { colors: 3, minColors: 3, chromaW: cw });
    ['ink', 'smooth', 'palette'].forEach((n) => m.mysRun(s, n));
    return s.pal.some((c) => c.lab[1] > 40);
  };
  assert.ok(st(10));
  assert.ok(!st(0), 'without the weight the greys take every slot');
});
