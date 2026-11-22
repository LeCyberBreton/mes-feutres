/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Synthetic photos of strokes of felt-tip on white paper, for the tests of the reader that measures your own markers.
 */
'use strict';
const { rng, rgbOf, srgbToLin, linToSrgb } = require('./synth');

/** Distance from a point to a stroke (a segment with round ends) and its position across the stroke, from -1 to 1. */
function across(s, x, y) {
  const c = Math.cos(s.ang), n = Math.sin(s.ang), dx = x - s.x, dy = y - s.y, u = dx * c + dy * n, v = -dx * n + dy * c, h = s.len / 2 - s.w / 2;
  const du = Math.max(0, Math.abs(u) - Math.max(0, h));
  return { d: Math.hypot(du, v), t: v / (s.w / 2) };
}

/**
 * A photo of a sheet of white paper with strokes: thick segments with round ends. The light is a colour cast times a brightness that
 * falls off from left to right; the ink reflects its colour times the paper's.
 * @param {Object} o - w, h; paper: [r, g, b]; st: [{x, y, len, w, ang, hex}]; cast; shade; noise; seed; streak: depth (0..1) of the streaks along the strokes;
 *   lines: pitch of printed lines (0 = none); table: width of the table seen around the sheet
 * @returns {{data: Uint8ClampedArray, width: number, height: number}}
 */
function strokes(o) {
  const { w, h, paper, st, cast = [1, 1, 1], shade = 0, noise = 0, seed = 1, streak = 0, lines = 0, table = 0 } = o, rand = rng(seed);
  const data = new Uint8ClampedArray(w * h * 4), pa = paper.map(srgbToLin), ink = st.map(s => rgbOf(s.hex).map(srgbToLin)), ph = st.map(() => rand() * 6.28);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, light = 1 - shade * (x / w), out = x < table || y < table || x >= w - table || y >= h - table;
    let k = -1, t = 0;
    for (let j = 0; j < st.length && k < 0; j++) { const a = across(st[j], x, y); if (a.d <= st[j].w / 2) { k = j; t = a.t; } }
    const grain = k >= 0 && streak ? 1 + streak * 0.5 * Math.sin(t * 9 + ph[k]) : 1, line = lines && !out && k < 0 && y % lines < 1.5;
    for (let c = 0; c < 3; c++) {
      const refl = out ? [0.35, 0.25, 0.18][c] : line ? [0.75, 0.85, 1][c] : k >= 0 ? ink[k][c] * grain : 1, v = linToSrgb(refl * pa[c] * cast[c] * light);
      data[i + c] = noise ? Math.min(255, Math.max(0, v + Math.round((rand() - 0.5) * 2 * noise))) : v;
    }
    data[i + 3] = 255;
  }
  return { data, width: w, height: h };
}

/**
 * Strokes in a grid, drawn in reading order.
 * @param {string[]} hexes - colours
 * @param {number} cols - strokes per row
 * @param {Object} [o] - x0, y0 (centre of the first), dx, dy (pitch), len, w, ang, jitter (hand-drawn shift, ± pixels)
 * @returns {Object[]} strokes for strokes()
 */
function layout(hexes, cols, o) {
  const g = Object.assign({ x0: 90, y0: 40, dx: 170, dy: 40, len: 130, w: 20, ang: 0, jitter: 0 }, o), rand = rng(7), j = () => (rand() - 0.5) * 2 * g.jitter;
  return hexes.map((hex, i) => ({ x: g.x0 + (i % cols) * g.dx + j(), y: g.y0 + Math.floor(i / cols) * g.dy + j(), len: g.len, w: g.w, ang: g.ang, hex }));
}

module.exports = { strokes, layout };
