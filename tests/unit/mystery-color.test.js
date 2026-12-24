/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Colour stage tests: Lab, CIEDE2000 against scikit-image, catalogue, palette choice.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { collection } = require('./mystery/scene');
const m = load();

test('Lab conversion matches scikit-image on reference colours', () => {
  for (const [rgb, lab] of require('./mystery/lab_ref.json')) {
    const got = m.mysLab(rgb[0], rgb[1], rgb[2]);
    got.forEach((v, i) => assert.ok(Math.abs(v - lab[i]) < 0.02, rgb + ' → ' + got + ' vs ' + lab));
  }
});

test('CIEDE2000 matches scikit-image (Sharma pairs, edge cases, 300 random pairs)', () => {
  const ref = require('./mystery/de00_ref.json');
  assert.ok(ref.length > 300);
  for (const r of ref) {
    const d = m.mysDe00(r[0], r[1], r[2], r[3], r[4], r[5]);
    assert.ok(Math.abs(d - r[6]) < 1e-4, r.slice(0, 6) + ': ' + d + ' vs ' + r[6]);
  }
  assert.ok(Math.abs(m.mysDe00(50, 2.6772, -79.7751, 50, 0, -82.7485) - 2.04245968) < 1e-6);
});

test('hex parsing accepts #rgb and #rrggbb and rejects the rest', () => {
  assert.deepStrictEqual(Array.from(m.mysHexRgb('#ff8000')), [255, 128, 0]);
  assert.deepStrictEqual(Array.from(m.mysHexRgb('f80')), [255, 136, 0]);
  for (const bad of ['', '#12', '#gg0000', null, undefined, '#1234567']) assert.strictEqual(m.mysHexRgb(bad), null);
});

test('catalogue keeps valid markers, normalises hex and adds Lab', () => {
  const cat = m.mysCatalog([{ name: 'A', hex: '#F00' }, { name: 'bad', hex: 'zz' }, { code: '7', hex: '00ff00' }]);
  assert.strictEqual(cat.length, 2);
  assert.strictEqual(cat[0].hex, '#ff0000');
  assert.strictEqual(cat[1].name, '7');
  assert.ok(cat[0].lab[0] > 50 && cat[0].lab[1] > 70);
});

/**
 * Picture made of equal bands of the given RGB colours.
 * @param {number[][]} cols colours
 * @returns {{n: number, rgb: Uint8ClampedArray}} pixels
 */
function bands(cols) {
  const n = cols.length * 400, rgb = new Uint8ClampedArray(n * 3);
  for (let i = 0; i < n; i++) rgb.set(cols[Math.floor(i / 400)], i * 3);
  return { n, rgb };
}

test('palette choice picks the markers closest to the picture colours, once each', () => {
  const cat = m.mysCatalog(collection()), want = [[200, 30, 30], [30, 160, 60], [40, 60, 200], [240, 220, 40]];
  const { n, rgb } = bands(want), h = m.mysHist(rgb, n);
  const o = m.mysOptions({ colors: 4, minColors: 4, minGain: 0 });
  const pick = m.mysPick(h, cat, o);
  assert.strictEqual(pick.length, 4);
  assert.strictEqual(new Set(pick).size, 4);
  const pal = pick.map((j) => cat[j]);
  for (const c of want) {
    const lab = m.mysLab(c[0], c[1], c[2]);
    const best = Math.min(...pal.map((p) => m.mysDe00(lab[0], lab[1], lab[2], p.lab[0], p.lab[1], p.lab[2])));
    assert.ok(best < 14, 'colour ' + c + ' is far from every chosen marker: ' + best);
  }
});

test('minSep keeps near-identical markers apart; assignment follows the nearest marker', () => {
  const twin = m.mysCatalog([{ hex: '#c82020' }, { hex: '#c92121' }, { hex: '#2020c8' }]);
  const { n, rgb } = bands([[200, 30, 30], [30, 30, 200]]), h = m.mysHist(rgb, n);
  const pick = m.mysPick(h, twin, m.mysOptions({ colors: 3, minColors: 3, minGain: 0 }));
  assert.ok(!(pick.includes(0) && pick.includes(1)), 'both twins chosen');
  const lab = m.mysAssign(h, rgb, n, [twin[0], twin[2]]);
  assert.ok(lab.slice(0, 400).every((v) => v === 0) && lab.slice(400).every((v) => v === 1));
});
test('precise uses every colour asked for (up to 30) when the photo and the range allow it', () => {
  const w = 120, h = 80, rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    const x = i % w, y = Math.floor(i / w), k = Math.floor(x / 10) + 12 * Math.floor(y / 20);
    rgb.set([(k * 53) % 256, (k * 97 + 40) % 256, (k * 31 + 90) % 256], i * 3);
  }
  const pal = (o) => {
    const st = m.mysStart({ w, h, rgb }, collection(), o);
    ['ink', 'smooth', 'palette'].forEach((n) => m.mysRun(st, n));
    return st.pal.length;
  };
  assert.strictEqual(pal({ preset: 'precise', colors: 30 }), 30);
  assert.strictEqual(pal({ preset: 'precise', colors: 22 }), 22);
  assert.ok(pal({ preset: 'precise', colors: 14 }) === 14);
});
