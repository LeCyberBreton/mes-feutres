/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Fine textures (a woven grille, a fabric): where they are, and a blur only there, so thin
 * lines between plain areas (frets, seams) stay sharp.
 */

/**
 * How much each pixel lies in a fine texture (a woven grille, a fabric, grain), 0 to 1: more than
 * a fifth to two fifths of the pixels around (window `win`) are on a luminance step, and light
 * and dark share them about evenly (share above the local mean 0.8 to 0.95 balanced). A thin
 * line between plain areas (a fret, a seam) is a minority in a plain neighbourhood: weight 0.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {number} win half window, in pixels
 * @returns {Float32Array} weight per pixel
 */
function mysTexture(g, win) {
  const w = g.w, h = g.h, n = w * h, y = new Float32Array(n), e = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    y[i] = 0.299 * g.rgb[3 * i] + 0.587 * g.rgb[3 * i + 1] + 0.114 * g.rgb[3 * i + 2];
  }
  for (let r = 1; r < h - 1; r++) {
    for (let x = 1; x < w - 1; x++) {
      const i = r * w + x;
      e[i] = Math.abs(y[i + 1] - y[i - 1]) + Math.abs(y[i + w] - y[i - w]) > 24 ? 1 : 0;
    }
  }
  const t2 = new Float32Array(n), R = Math.max(1, Math.round(win)), mean = Float32Array.from(y);
  mysBox2(e, t2, w, h, R);
  mysBox2(mean, t2, w, h, R);
  const up = new Float32Array(n);
  for (let i = 0; i < n; i++) up[i] = y[i] > mean[i] ? 1 : 0;
  mysBox2(up, t2, w, h, R);
  const step = (v, a, z) => {
    const t = Math.min(1, Math.max(0, (v - a) / (z - a)));
    return t * t * (3 - 2 * t);
  };
  for (let i = 0; i < n; i++) {
    e[i] = step(e[i], 0.2, 0.4) * step(1 - Math.abs(2 * up[i] - 1), 0.8, 0.95);
  }
  return e;
}

/**
 * Blur only where the photo is a fine texture (mysTexture): the blurred and the sharp photo are
 * mixed by that weight, so frets, seams and outlines stay sharp and a weave turns to one tone.
 * Only the blocks with some texture are blurred: elsewhere the weight is 0 and the photo is kept.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {number} sigma blur in pixels where the texture is dense (0 = no change)
 * @param {number} win half window of the texture test, in pixels
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} new grid (or g when sigma is 0)
 */
function mysDetex(g, sigma, win) {
  if (!(sigma > 0)) return g;
  const k = mysTexture(g, win), b = mysBlur(g, sigma, k), out = new Uint8ClampedArray(g.rgb.length);
  for (let i = 0; i < k.length; i++) {
    for (let c = 0; c < 3; c++) {
      out[3 * i + c] = g.rgb[3 * i + c] + k[i] * (b.rgb[3 * i + c] - g.rgb[3 * i + c]);
    }
  }
  return { w: g.w, h: g.h, rgb: out };
}
