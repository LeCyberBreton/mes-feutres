/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Find the four corners of a picture lying on a plain background (a puzzle on a table,
 * a page on a wall): background colour from the photo edge, largest blob that differs from it.
 */

/**
 * Most frequent colour of the outer ring of the photo (3 % of the short side): the background,
 * even when the picture touches two edges of the photo.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g photo
 * @returns {number[]} [r, g, b] mean of the most populated 16-level colour cell
 */
function mysRing(g) {
  const b = Math.max(1, Math.round(Math.min(g.w, g.h) * 0.03)), cnt = new Uint32Array(4096);
  const sum = new Float64Array(4096 * 3);
  for (let y = 0; y < g.h; y++) {
    for (let x = 0; x < g.w; x++) {
      if (x >= b && y >= b && x < g.w - b && y < g.h - b) continue;
      const i = (y * g.w + x) * 3, r = g.rgb[i], gg = g.rgb[i + 1], bb = g.rgb[i + 2];
      const k = ((r >> 4) << 8) | ((gg >> 4) << 4) | (bb >> 4);
      cnt[k]++;
      sum[3 * k] += r;
      sum[3 * k + 1] += gg;
      sum[3 * k + 2] += bb;
    }
  }
  let k = 0;
  for (let j = 1; j < 4096; j++) if (cnt[j] > cnt[k]) k = j;
  return [0, 1, 2].map((c) => sum[3 * k + c] / Math.max(1, cnt[k]));
}

/**
 * Number of photo edges (0 to 4) the blob runs along for more than a third of their length: a
 * picture on a background leaves background on at least two sides, so three or more means that
 * the blob is the table or the shelf, not the picture.
 * @param {Uint8Array} b blob mask
 * @param {number} w width
 * @param {number} h height
 * @returns {number} edges touched
 */
function mysEdges(b, w, h) {
  let t = 0, bo = 0, l = 0, r = 0;
  for (let x = 0; x < w; x++) { t += b[x]; bo += b[(h - 1) * w + x]; }
  for (let y = 0; y < h; y++) { l += b[y * w]; r += b[y * w + w - 1]; }
  return [t > w / 3, bo > w / 3, l > h / 3, r > h / 3].filter(Boolean).length;
}

/**
 * Corners of the largest area that differs from the background, or null when there is no
 * clear one (less than 20 % of the photo, no background at all, or a blob along three edges).
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g photo (a small copy is enough)
 * @returns {number[]|null} [x0, y0, ... x3, y3] top left, top right, bottom right, bottom left
 */
function mysAutoQuad(g) {
  const w = g.w, h = g.h, n = w * h, bg = mysRing(g), m = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const d = Math.hypot(g.rgb[3 * i] - bg[0], g.rgb[3 * i + 1] - bg[1], g.rgb[3 * i + 2] - bg[2]);
    m[i] = d > 40 ? 1 : 0;
  }
  const f = Float32Array.from(m), r = Math.max(1, Math.round(Math.min(w, h) / 150));
  const cl = mysSpread(mysSpread(f, w, h, r, true), w, h, r, false);
  const op = mysSpread(mysSpread(cl, w, h, r, false), w, h, r, true);
  const blob = mysKeepBig(Uint8Array.from(op, (v) => (v > 0 ? 1 : 0)), w, h, Math.round(n * 0.2));
  let cnt = 0;
  const best = [[Infinity], [-Infinity], [-Infinity], [-Infinity]];
  const score = [(x, y) => x + y, (x, y) => x - y, (x, y) => x + y, (x, y) => y - x];
  for (let i = 0; i < n; i++) {
    if (!blob[i]) continue;
    cnt++;
    const x = i % w, y = (i - x) / w;
    for (let k = 0; k < 4; k++) {
      const s = score[k](x, y);
      if (k === 0 ? s < best[0][0] : s > best[k][0]) {
        best[k] = [s, x + (k === 1 || k === 2 ? 1 : 0), y + (k > 1 ? 1 : 0)];
      }
    }
  }
  if (!cnt || cnt > n * 0.97 || mysEdges(blob, w, h) >= 3) return null;
  return [].concat(...best.map((b) => [b[1], b[2]]));
}
