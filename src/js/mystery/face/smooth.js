/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The smoothing of a photo with faces: strong on the scene, light on the skin and hair,
 * nearly none on the eyes and mouth.
 */

/**
 * Smooth the scene at half size (four times fewer pixels: it only gives large zones), then back to
 * size.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {Object} o options of the smoothing
 * @param {number} s millimetres per pixel
 * @returns {Uint8ClampedArray} smoothed RGB, same size as the grid
 */
function mysFaceScene(g, o, s) {
  const w = g.w, h = g.h, W = (w + 1) >> 1, H = (h + 1) >> 1,
    a = new Uint8ClampedArray(W * H * 3), out = new Uint8ClampedArray(w * h * 3);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const r = Math.min(1, w - 1 - 2 * x), d = Math.min(1, h - 1 - 2 * y) * w,
        p = 2 * y * w + 2 * x;
      for (let c = 0; c < 3; c++) {
        a[3 * (y * W + x) + c] = (g.rgb[3 * p + c] + g.rgb[3 * (p + r) + c] +
          g.rgb[3 * (p + d) + c] + g.rgb[3 * (p + d + r) + c]) / 4;
      }
    }
  }
  const q = mysSmoothGrid({ w: W, h: H, rgb: a }, o, 2 * s);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = 3 * (y * w + x), k = 3 * ((y >> 1) * W + (x >> 1));
      out[p] = q[k];
      out[p + 1] = q[k + 1];
      out[p + 2] = q[k + 2];
    }
  }
  return out;
}

/**
 * Smooth the scene more than the faces (st.part: the map of mysFaceMap).
 * @param {Object} st state
 */
function mysFaceSmooth(st) {
  const s = st.plan.s, w = st.w, how = (blurMm, smoothMm, sigma) =>
    Object.assign({}, st.o, { blurMm, smoothMm, sigma });
  const out = mysFaceScene(st.grid, how(1, 1.2, 34), s),
    ways = [[3, how(0, 0.4, 14)], [4, how(0, 0.15, 10)]];
  for (const [part, o] of ways) {
    const pad = Math.ceil(mysSmoothReach(o, s)),
      all = st.faces.map((f) => mysFaceBox(st, f.x, f.y, f.r * (part === 4 ? 1.6 : 4.6) + pad));
    for (const b of mysFaceJoin(all)) {
      const W = b[2] - b[0], H = b[3] - b[1],
        g = { w: W, h: H, rgb: new Uint8ClampedArray(W * H * 3) };
      const row = (y) => 3 * ((b[1] + y) * w + b[0]);
      for (let y = 0; y < H; y++) g.rgb.set(st.grid.rgb.subarray(row(y), row(y) + 3 * W),
        3 * y * W);
      const q = mysSmoothGrid(g, o, s);
      for (let i = 0; i < W * H; i++) {
        const t = row((i / W) | 0) + 3 * (i % W), p = st.part[t / 3];
        if (p === 4 ? part === 4 : p && part === 3) for (let c = 0; c < 3;
        c++) out[t + c] = q[3 * i + c];
      }
    }
  }
  st.rgb = out;
}
