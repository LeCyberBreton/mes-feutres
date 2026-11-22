/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: the colours of a chart (real markers of the catalogue, so that the right answer is known) and how the swatches are laid out.
 */
'use strict';
const { rng } = require('../../tests/unit/synth');

const SETS = ['gn-360', 'fl-164', 'lgel-144', 'cr-80'];

/**
 * Picks markers of a set whose colours differ from each other by at least 6 (ΔE 2000), at random.
 * @param {Object} A - the application, loaded in Node (tests/unit/loader.js) with its model built
 * @param {string} setId - the set
 * @param {number} n - how many
 * @param {function(): number} rand - uniform generator
 * @returns {Object[]} markers (see mInfo)
 */
function pickMarkers(A, setId, n, rand) {
  const set = A.M.smap[setId], pool = set.list.map(num => A.mInfo(set, num)).filter(m => m.color), out = [];
  for (let tries = 0; out.length < n && tries < 5000; tries++) {
    const m = pool[Math.floor(rand() * pool.length)];
    if (!out.includes(m) && out.every(o => A.dE00(A.hex2lab(o.color), A.hex2lab(m.color)) >= 6)) out.push(m);
  }
  return out;
}

/**
 * One page of a scene: the swatches in rows on a 1000 × 700 page, each with the marker it was made from.
 * @param {Object} A - the application, loaded in Node
 * @param {Object} scene - from SCENES
 * @param {number} seed - which page of the scene
 * @returns {{sw: Object[], markers: Object[], pw: number, ph: number}}
 */
function chartOf(A, scene, seed) {
  const rand = rng(1000 + seed * 7919), n = scene.n || 12, cols = n === 24 ? 6 : 4, r = n === 24 ? 34 : 52, pw = 1000, ph = 700;
  const markers = pickMarkers(A, SETS[seed % SETS.length], n, rand), rows = Math.ceil(n / cols), dx = (pw - 160) / cols, dy = (ph - 120) / rows;
  const sw = markers.map((m, i) => ({ x: 80 + dx * (i % cols + 0.5) + (rand() - 0.5) * 10, y: 60 + dy * (Math.floor(i / cols) + 0.5) + (rand() - 0.5) * 10, r, hex: m.color, n: (i * 7 + seed) % 100 }));
  return { sw, markers, pw, ph };
}

module.exports = { chartOf, SETS };
