/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file 2.39: after a merge pass, mysRezone gives the zones of mysFlood, mysDistPatch the map of
 * mysDist, and the incremental merge ends in the same state as the plain loop.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { rng, scene, collection } = require('./mystery/scene');
const { plainMergeLoop } = require('./mystery/plain-merge');
const m = load();

/**
 * Label map of large blocks with specks, then a random merge pass (as mysApplyMerge leaves it).
 * @param {number} w width
 * @param {number} h height
 * @param {number} seed random seed
 * @param {number} [odds] chance that a speck is absorbed (0.7)
 * @returns {Object} {lab after the pass, z before, zl, adj}
 */
function pass(w, h, seed, odds) {
  const r = rng(seed), lab = new Uint8Array(w * h), bx = 7 + Math.floor(r() * 30);
  for (let i = 0; i < w * h; i++) lab[i] = ((((i % w) / bx) | 0) + (((i / w / bx) | 0) * 3)) % 5;
  for (let k = 0; k < (w * h) / 40; k++) lab[Math.floor(r() * w * h)] = Math.floor(r() * 6);
  const z = m.mysFlood(lab, w, h), adj = m.mysAdj(z.zid, z.Z, w, h), zl = Uint8Array.from(z.lab);
  for (const key of adj.keys()) {
    const a = Math.floor(key / z.Z), b = key % z.Z;
    if (z.area[a] < 4 && r() < (odds || 0.7)) zl[a] = z.lab[b];
  }
  for (let i = 0; i < lab.length; i++) lab[i] = zl[z.zid[i]];
  return { lab, z, zl, adj };
}

test('the zones after a pass are those of mysFlood, numbered the same way', () => {
  for (const [w, h, s] of [[1, 1, 1], [9, 7, 2], [60, 45, 3], [131, 97, 4], [200, 30, 5]]) {
    const p = pass(w, h, s), want = m.mysFlood(p.lab, w, h), got = m.mysRezone(p.z, p.zl, p.adj, w).z;
    assert.deepStrictEqual(got, want, `${w}×${h}`);
  }
});

test('the patched distance map is mysDist, or the patch says it could not prove it', () => {
  let proved = 0;
  for (let s = 1; s <= 12; s++) {
    const w = 240 + s * 9, h = 200 + s * 7, p = pass(w, h, s * 13, 0.004), st = { w, h };
    st.dist = m.mysDist(p.z.zid, w, h);
    const pk = m.mysPeaks(p.z.zid, st.dist, p.z.Z, w, h), r = m.mysRezone(p.z, p.zl, p.adj, w);
    if (!m.mysDistPatch(st, r, pk.r)) continue;
    proved++;
    assert.deepStrictEqual(Buffer.from(st.dist.buffer), Buffer.from(m.mysDist(r.z.zid, w, h).buffer));
  }
  assert.ok(proved >= 3, `only ${proved} patches proved`);
});

test('a lone speck in a stripe is patched, and the patch matches mysDist', () => {
  const w = 300, h = 200, lab = new Uint8Array(w * h).map((_, i) => ((i / w / 20) | 0) % 2 + 1);
  lab[90 * w + 60] = 3;
  const z = m.mysFlood(lab, w, h), adj = m.mysAdj(z.zid, z.Z, w, h), zl = Uint8Array.from(z.lab);
  zl[z.zid[90 * w + 60]] = 1;
  const st = { w, h, dist: m.mysDist(z.zid, w, h) }, pk = m.mysPeaks(z.zid, st.dist, z.Z, w, h);
  const r = m.mysRezone(z, zl, adj, w);
  assert.strictEqual(m.mysDistPatch(st, r, pk.r), true);
  assert.deepStrictEqual(Buffer.from(st.dist.buffer), Buffer.from(m.mysDist(r.z.zid, w, h).buffer));
});

/**
 * State ready for the merge: the stages before it on a scene with light lines.
 * @param {string} preset preset name
 * @param {number} seed scene seed
 * @returns {Object} state
 */
function before(preset, seed) {
  const g = scene(150, 210, seed);
  for (let x = 0; x < 150; x++) for (const y of [60, 61, 140]) g.rgb.fill(235, (y * 150 + x) * 3, (y * 150 + x) * 3 + 3);
  const st = m.mysStart(g, collection(), { preset, colors: 12 });
  for (const s of ['ink', 'smooth', 'palette', 'assign', 'mode']) m.mysRun(st, s);
  m.mysPalDe(st);
  return st;
}

test('the incremental merge ends in the state of the plain loop, on every preset', () => {
  for (const [preset, seed] of [['fast', 1], ['normal', 2], ['fine', 3], ['precise', 4], ['lead', 5]]) {
    const a = before(preset, seed), b = structuredClone(a);
    m.mysMerge(a);
    plainMergeLoop(m, b);
    if (b.o.minWidthMm > 0 && m.mysThin(b)) plainMergeLoop(m, b);
    for (const k of ['lab', 'dist', 'zones', 'spots', 'passes']) assert.deepStrictEqual(a[k], b[k], `${preset}: ${k}`);
    assert.deepStrictEqual(a.spots.k, b.spots.k, preset);
  }
});
