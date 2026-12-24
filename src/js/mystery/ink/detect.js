/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Detect the dark lead lines (the "ink") of a photo: local contrast, hysteresis, size filter.
 */

/**
 * Keep the 8-connected groups of a mask that hold at least minPx pixels.
 * @param {Uint8Array} m mask (1 = set)
 * @param {number} w width
 * @param {number} h height
 * @param {number} minPx smallest group kept
 * @returns {Uint8Array} filtered mask (a new array)
 */
function mysKeepBig(m, w, h, minPx) {
  const n = w * h, out = new Uint8Array(n), seen = new Uint8Array(n), q = new Int32Array(n);
  for (let s = 0; s < n; s++) {
    if (!m[s] || seen[s]) continue;
    let head = 0, tail = 0;
    q[tail++] = s;
    seen[s] = 1;
    while (head < tail) {
      const i = q[head++], x = i % w, y = (i - x) / w;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy, j = yy * w + xx;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h || !m[j] || seen[j]) continue;
          seen[j] = 1;
          q[tail++] = j;
        }
      }
    }
    if (tail >= minPx) for (let k = 0; k < tail; k++) out[q[k]] = 1;
  }
  return out;
}

/**
 * Hysteresis: pixels whose score reaches lo that touch a pixel reaching hi (8-connected).
 * @param {Float32Array} sc score per pixel (higher = darker)
 * @param {number} w width
 * @param {number} h height
 * @param {number} lo low threshold
 * @param {number} hi high threshold
 * @returns {Uint8Array} mask
 */
function mysHyst(sc, w, h, lo, hi) {
  const n = w * h, m = new Uint8Array(n), q = new Int32Array(n);
  let top = 0;
  for (let i = 0; i < n; i++) if (sc[i] >= hi) { m[i] = 1; q[top++] = i; }
  while (top) {
    const i = q[--top], x = i % w, y = (i - x) / w;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy, j = yy * w + xx;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h || m[j] || sc[j] < lo) continue;
        m[j] = 1;
        q[top++] = j;
      }
    }
  }
  return m;
}

/**
 * Ink mask of a grid, with gaps of 1 or 2 pixels sealed. Strong leads: dark relative to the
 * local black and white levels, with
 * hysteresis. Faint leads (blurred or washed out photos): narrow dark ridges found by a black-hat
 * filter, kept when long enough to be more than a puzzle joint or a speck.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {Object} o options (inkLo, inkHi, inkFine, inkMinMm2, inkLenMm)
 * @param {number} s millimetres per grid pixel
 * @returns {Uint8Array} 1 where there is ink
 */
function mysInkMask(g, o, s) {
  const w = g.w, h = g.h, y = mysLuma(g), B = Math.max(4, Math.round(1.6 / s));
  const bl = mysLevels(y, w, h, B, 2, false), wh = mysLevels(y, w, h, B, 2, true);
  const sc = new Float32Array(y.length), fl = mysFloor(y) + 40;
  for (let i = 0; i < sc.length; i++) {
    const b = Math.min(bl[i], fl);
    sc[i] = 1 - (y[i] - b) / Math.max(wh[i] - b, 60);
  }
  const strong = mysHyst(sc, w, h, o.inkLo, o.inkHi), r = Math.max(1, Math.round(0.45 / s));
  const close = mysSpread(mysSpread(y, w, h, r, true), w, h, r, false);
  const fine = new Uint8Array(y.length);
  for (let i = 0; i < y.length; i++) fine[i] = close[i] - y[i] > o.inkFine ? 1 : 0;
  const keep = mysKeepBig(fine, w, h, Math.round(o.inkLenMm / s));
  for (let i = 0; i < keep.length; i++) strong[i] |= keep[i];
  const big = mysKeepBig(strong, w, h, Math.max(2, Math.round(o.inkMinMm2 / (s * s))));
  const seal = mysSpread(mysSpread(Float32Array.from(big), w, h, 1, true), w, h, 1, false);
  return Uint8Array.from(seal, (v) => (v > 0 ? 1 : 0));
}
