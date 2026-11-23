/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Small pixel filters of the ink stage: luminance, window min / max, local levels.
 */

/**
 * Luminance (0..255) of a grid, softened by a 3 x 3 box against sensor noise.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @returns {Float32Array} luminance per pixel
 */
function mysLuma(g) {
  const w = g.w, h = g.h, n = w * h, y = new Float32Array(n), t = new Float32Array(n);
  for (let i = 0, j = 0; i < n; i++, j += 3) {
    y[i] = 0.299 * g.rgb[j] + 0.587 * g.rgb[j + 1] + 0.114 * g.rgb[j + 2];
  }
  for (let r = 0; r < h; r++) {
    for (let x = 0; x < w; x++) {
      const i = r * w + x;
      t[i] = (y[i - (x > 0 ? 1 : 0)] + y[i] + y[i + (x < w - 1 ? 1 : 0)]) / 3;
    }
  }
  for (let r = 0; r < h; r++) {
    for (let x = 0; x < w; x++) {
      const i = r * w + x;
      y[i] = (t[i - (r > 0 ? w : 0)] + t[i] + t[i + (r < h - 1 ? w : 0)]) / 3;
    }
  }
  return y;
}

/**
 * Minimum or maximum over a (2r + 1) x (2r + 1) window, in two separable passes.
 * @param {Float32Array} a values
 * @param {number} w width
 * @param {number} h height
 * @param {number} r radius in pixels
 * @param {boolean} max true for the maximum, false for the minimum
 * @returns {Float32Array} filtered values (a new array)
 */
function mysSpread(a, w, h, r, max) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length), s = max ? 1 : -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = -Infinity;
      const k1 = Math.min(w - 1, x + r);
      for (let k = Math.max(0, x - r); k <= k1; k++) v = Math.max(v, s * a[y * w + k]);
      t[y * w + x] = v;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = -Infinity;
      const k1 = Math.min(h - 1, y + r);
      for (let k = Math.max(0, y - r); k <= k1; k++) v = Math.max(v, t[k * w + x]);
      o[y * w + x] = s * v;
    }
  }
  return o;
}

/**
 * Local black (or white) level: the minimum (maximum) of B x B blocks, spread over rb blocks, then
 * interpolated back to every pixel. Follows uneven light without costing a full-size window.
 * @param {Float32Array} y luminance
 * @param {number} w width
 * @param {number} h height
 * @param {number} B block size in pixels
 * @param {number} rb spread radius in blocks
 * @param {boolean} max true for the white level, false for the black level
 * @returns {Float32Array} level per pixel
 */
function mysLevels(y, w, h, B, rb, max) {
  const bw = Math.ceil(w / B), bh = Math.ceil(h / B);
  const a = new Float32Array(bw * bh).fill(max ? -1 : 1e9);
  for (let i = 0; i < y.length; i++) {
    const b = Math.floor(i / w / B) * bw + Math.floor((i % w) / B);
    a[b] = max ? Math.max(a[b], y[i]) : Math.min(a[b], y[i]);
  }
  const s = mysSpread(a, bw, bh, rb, max), out = new Float32Array(y.length);
  for (let py = 0; py < h; py++) {
    const v = Math.min(bh - 1.001, Math.max(0, (py + 0.5) / B - 0.5));
    const v0 = Math.floor(v), fy = v - v0;
    for (let px = 0; px < w; px++) {
      const u = Math.min(bw - 1.001, Math.max(0, (px + 0.5) / B - 0.5));
      const u0 = Math.floor(u), fx = u - u0, p = v0 * bw + u0;
      const top = s[p] * (1 - fx) + s[p + 1] * fx, bot = s[p + bw] * (1 - fx) + s[p + bw + 1] * fx;
      out[py * w + px] = top * (1 - fy) + bot * fy;
    }
  }
  return out;
}
