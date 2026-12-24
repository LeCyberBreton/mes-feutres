/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 3 of the photo reader: which pixels are « ink » (clearly not white paper).
 */

/**
 * Box blur 3 × 3 (horizontal, then vertical) of one plane.
 * @param {Float32Array} a - the plane
 * @param {Scan} d - the scan (for W, H, N)
 * @returns {Float32Array} the blurred plane
 */
function detBlur(a, d) {
  const { W, H, N } = d, t = new Float32Array(N), o = new Float32Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; t[i] = (a[x > 0 ? i - 1 : i] + a[i] + a[x < W - 1 ? i + 1 : i]) / 3; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; o[i] = (t[y > 0 ? i - W : i] + t[i] + t[y < H - 1 ? i + W : i]) / 3; }
  return o;
}

/**
 * The normalised photo in Lab, lightly blurred: ink = at least opt.ti (7) away from white, and not on an edge
 * between two different colours (opt.te, 3, is the largest step allowed between neighbours). For a digital
 * page, opt.ref names the colour of the background instead of white. With opt.mask (the paper-like pixels) the
 * two thresholds rise with the noise measured on the paper (2.2 times its median step, 3 times its median
 * distance from white), so that a grainy photo is not read as covered with ink; a clean one is unchanged. On a
 * grainy photo (median step over 0.8) the step allowed also grows with the distance from white, because dark
 * colours are the noisiest: a dark swatch would otherwise be taken for a series of edges.
 * @param {Scan} d - the scan
 * @param {{R: Float32Array, G: Float32Array, B: Float32Array}} n - normalised planes
 * @param {{te?: number, ti?: number, ref?: number[], mask?: Uint8Array}} opt - [te, ti] sensitivity; [ref] Lab colour that is not ink (white); [mask] paper-like pixels
 * @returns {Uint8Array} 1 for ink pixels
 */
function detInkMask(d, n, opt) {
  const { W, H, N } = d;
  const Lq = new Float32Array(N), Aq = new Float32Array(N), Bq = new Float32Array(N);
  for (let i = 0; i < N; i++) { const l = lin2lab(Math.min(1.4, n.R[i]), Math.min(1.4, n.G[i]), Math.min(1.4, n.B[i])); Lq[i] = Math.min(100, l[0]); Aq[i] = l[1]; Bq[i] = l[2]; }
  const ref = opt.ref || [100, 0, 0], [bL, bA, bB] = [Lq, Aq, Bq].map(a => detBlur(a, d));
  const nz = opt.mask ? detNoise([bL, bA, bB], d, opt.mask, ref) : { step: 0, dist: 0 };
  const te = Math.max(opt.te || 3, 2.2 * nz.step), ti = Math.max(opt.ti || 7, 3 * nz.dist), Te2 = te * te, Ti2 = ti * ti, ink = new Uint8Array(N);
  const grain = nz.step > 0.8 ? 1 / 900 : 0;                 /* the squared distance from white, over 900, widens the step allowed */
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x, dl = ref[0] - bL[i], da0 = bA[i] - ref[1], db0 = bB[i] - ref[2], di = dl * dl + da0 * da0 + db0 * db0;
    if (di < Ti2) continue;
    let dx = bL[i + 1] - bL[i - 1], da = bA[i + 1] - bA[i - 1], db = bB[i + 1] - bB[i - 1];
    if (dx * dx + da * da + db * db > Te2 * (1 + grain * di)) continue;
    dx = bL[i + W] - bL[i - W]; da = bA[i + W] - bA[i - W]; db = bB[i + W] - bB[i - W];
    if (dx * dx + da * da + db * db > Te2 * (1 + grain * di)) continue;
    ink[i] = 1;
  }
  return ink;
}
