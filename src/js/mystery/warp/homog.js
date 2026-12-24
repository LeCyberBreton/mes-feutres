/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Perspective correction: the homography that sends a rectangle onto four corners of the
 * photo, the size of the straightened picture, and the resampling itself.
 */

/**
 * Homography from the rectangle [0, W] x [0, H] to a quadrilateral (corners in the order top
 * left, top right, bottom right, bottom left), by Gaussian elimination of the 8 x 8 system.
 * @param {number[]} q corners [x0, y0, x1, y1, x2, y2, x3, y3]
 * @param {number} W width of the rectangle
 * @param {number} H height of the rectangle
 * @returns {number[]} 3 x 3 matrix, row major, h[8] = 1
 */
function mysHomog(q, W, H) {
  const src = [0, 0, W, 0, W, H, 0, H], A = [];
  for (let i = 0; i < 4; i++) {
    const u = src[2 * i], v = src[2 * i + 1], x = q[2 * i], y = q[2 * i + 1];
    A.push([u, v, 1, 0, 0, 0, -u * x, -v * x, x]);
    A.push([0, 0, 0, u, v, 1, -u * y, -v * y, y]);
  }
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    if (Math.abs(A[c][c]) < 1e-12) throw new Error('mystery: the four corners are aligned');
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k];
    }
  }
  return A.map((row, i) => row[8] / A[i][i]).concat([1]);
}

/**
 * Size of the straightened picture: the longer of each pair of opposite sides, scaled so that
 * the long side is at most `cap` pixels.
 * @param {number[]} q corners (as in mysHomog)
 * @param {number} cap largest side in pixels
 * @returns {{w: number, h: number}} size
 */
function mysWarpSize(q, cap) {
  const d = (a, b) => Math.hypot(q[2 * a] - q[2 * b], q[2 * a + 1] - q[2 * b + 1]);
  const w = Math.max(d(0, 1), d(3, 2)), h = Math.max(d(0, 3), d(1, 2));
  const k = Math.min(1, cap / Math.max(w, h, 1));
  return { w: Math.max(8, Math.round(w * k)), h: Math.max(8, Math.round(h * k)) };
}

/**
 * Straighten a grid: every pixel of the w x h result is read at its place in the quadrilateral,
 * with bilinear interpolation.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g photo
 * @param {number[]} q corners in photo pixels (as in mysHomog)
 * @param {number} w width of the result
 * @param {number} h height of the result
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} straightened picture
 */
function mysWarp(g, q, w, h) {
  const m = mysHomog(q, w, h), out = new Uint8ClampedArray(w * h * 3), W = g.w, s = g.rgb;
  for (let v = 0; v < h; v++) {
    for (let u = 0; u < w; u++) {
      const U = u + 0.5, V = v + 0.5, z = m[6] * U + m[7] * V + 1;
      const x = Math.min(W - 1.001, Math.max(0, (m[0] * U + m[1] * V + m[2]) / z - 0.5));
      const y = Math.min(g.h - 1.001, Math.max(0, (m[3] * U + m[4] * V + m[5]) / z - 0.5));
      const x0 = Math.floor(x), y0 = Math.floor(y), ax = x - x0, ay = y - y0;
      const p = (y0 * W + x0) * 3, o = (v * w + u) * 3;
      for (let c = 0; c < 3; c++) {
        const t = s[p + c] + ax * (s[p + 3 + c] - s[p + c]);
        const b = s[p + 3 * W + c] + ax * (s[p + 3 * W + 3 + c] - s[p + 3 * W + c]);
        out[o + c] = t + ay * (b - t);
      }
    }
  }
  return { w, h, rgb: out };
}
