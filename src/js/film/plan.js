/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: which pixels are coloured at each frame. The markers come one after the other, light to
 * dark (the order of the legend), and each one sweeps its zones in slanted strokes.
 */

/**
 * The marker of each pixel, and how many pixels each marker colours.
 * @param {{w: number, h: number, rgba: Uint8ClampedArray}} sol - the solution
 * @param {Array<{hex: string}>} pal - the palette of the page
 * @returns {{of: Uint8Array, n: Uint32Array}} of: index in the palette, 255 for the bare paper
 */
function filmOwners(sol, pal) {
  const N = sol.w * sol.h, of = new Uint8Array(N).fill(255), n = new Uint32Array(pal.length), d = sol.rgba;
  const idx = new Map(pal.map((p, i) => [parseInt(p.hex.slice(1), 16), i]));
  for (let i = 0, j = 0; i < N; i++, j += 4) {
    const k = idx.get(d[j] << 16 | d[j + 1] << 8 | d[j + 2]);
    if (k !== undefined) { of[i] = k; n[k]++; }
  }
  return { of, n };
}

/**
 * The frame at which each marker starts: a large zone or a dark colour lasts longer, the paper takes no time.
 * @param {Array<{hex: string, id: string}>} pal - the palette of the page
 * @param {Uint32Array} n - pixels of each marker
 * @param {number} N - pixels of the drawing
 * @param {number} F - frames of the colouring
 * @returns {Array<number>} one more than the palette (the last one is F)
 */
function filmStarts(pal, n, N, F) {
  const long = pal.map((p, i) => {
    const v = parseInt(p.hex.slice(1), 16), light = (0.3 * (v >> 16) + 0.59 * (v >> 8 & 255) + 0.11 * (v & 255)) / 255;
    return n[i] && p.id !== 'paper' ? Math.pow(n[i] / N, 0.4) * (1.25 - light) : 0;
  });
  const sum = long.reduce((a, b) => a + b, 0) || 1, at = [0];
  long.forEach((v, i) => at.push(at[i] + v / sum * F));
  at[pal.length] = F;
  return at;
}

/**
 * How far along its sweep a pixel is: slanted strokes with uneven, rounded ends, back and forth from one marker to the next.
 * @param {number} w - width of the drawing (px)
 * @returns {function(number, number, number): number} (x, y, marker)
 */
function filmSweep(w) {
  const jag = Array.from({ length: 512 }, (_, i) => { const v = Math.sin(i * 12.9898 + 4) * 43758.5453; return v - Math.floor(v); });
  const wide = Math.max(1, w / 55);
  return (x, y, k) => {
    const r = (y - x * 0.6) / wide + 200, s = Math.floor(r), e = (r - s) * 2 - 1, u = x + y * 0.6;
    return (k & 1 ? -u : u) + (jag[s & 511] * 0.07 + e * e * 0.012) * w;
  };
}

/**
 * The colouring, frame by frame.
 * @param {Object} sol - the solution
 * @param {Array} pal - the palette of the page
 * @param {number} F - frames of the colouring
 * @param {Array<number>} spot - the spot shown up close (see filmFocus)
 * @returns {{order: Uint32Array, upto: Uint32Array, at: Array<number>, used: Array<number>, pen: Array, near: Array}}
 *   order: the pixels in the order they are coloured; upto[f]: how many are coloured before frame f; at: see
 *   filmStarts; used: the markers (paper left out); pen and near: the tip at each frame, on the page and up close
 */
function filmPlan(sol, pal, F, spot) {
  const { w, h } = sol, N = w * h, { of, n } = filmOwners(sol, pal), at = filmStarts(pal, n, N, F), pos = filmSweep(w);
  const lo = pal.map(() => Infinity), hi = pal.map(() => -Infinity), when = new Uint16Array(N), upto = new Uint32Array(F + 2);
  const each = fn => { for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (of[i] < 255) fn(x, y, i, of[i]); };
  each((x, y, i, k) => { const u = pos(x, y, k); if (u < lo[k]) lo[k] = u; if (u > hi[k]) hi[k] = u; });
  const all = filmTrack(F, w, h, [0.5, 0.5]), close = filmTrack(F, w, h, spot);
  each((x, y, i, k) => {
    const f = Math.min(F - 1, at[k] + (pos(x, y, k) - lo[k]) / (hi[k] - lo[k] + 1) * (at[k + 1] - at[k]) | 0);
    when[i] = f; upto[f + 1]++; if (pal[k].id === 'paper') return;
    all.add(f, x, y);
    if (Math.abs(x / w - spot[0]) < 0.17 && Math.abs(y / h - spot[1]) < 0.17) close.add(f, x, y);
  });
  for (let f = 0; f <= F; f++) upto[f + 1] += upto[f];
  const next = upto.slice(), order = new Uint32Array(upto[F]);
  each((x, y, i) => { order[next[when[i]]++] = i; });
  return { order, upto, at, used: pal.map((p, i) => i).filter(i => n[i] && pal[i].id !== 'paper'), pen: all.path(), near: close.path() };
}
