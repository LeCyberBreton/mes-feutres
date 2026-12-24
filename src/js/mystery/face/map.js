/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Where each part of a face lies on the grid: 0 the scene (clothes too), 2 the hair, 3 the
 * skin, 4 the eyes, eyebrows and mouth. Built from the points of each face and its silhouette.
 */

/**
 * The axes of a face: unit vectors to its left eye side and to its chin, and useful lengths.
 * @param {{x: number, y: number, r: number, p: number[]}} f face, in grid pixels
 * @returns {Object} ex, ey (middle of the eyes), mx, my (mouth), ux, uy (along the eyes), r (half
 *   size)
 */
function mysFaceAxes(f) {
  const p = f.p, ex = (p[0] + p[2]) / 2, ey = (p[1] + p[3]) / 2,
    d = Math.hypot(p[2] - p[0], p[3] - p[1]) || 1;
  return { ex, ey, mx: p[6], my: p[7], ux: (p[2] - p[0]) / d, uy: (p[3] - p[1]) / d, r: f.r };
}

/**
 * True when a point lies in an ellipse turned like the face.
 * @param {Object} a axes from mysFaceAxes
 * @param {number} dx offset from the centre of the ellipse
 * @param {number} dy offset from the centre of the ellipse
 * @param {number} rx half width along the eyes
 * @param {number} ry half height towards the chin
 * @returns {boolean} inside
 */
function mysFaceIn(a, dx, dy, rx, ry) {
  const u = dx * a.ux + dy * a.uy, v = dy * a.ux - dx * a.uy;
  return (u * u) / (rx * rx) + (v * v) / (ry * ry) <= 1;
}

/**
 * Median colour (Lab) of a patch of the face: the skin or the hair of this person, whatever its
 * tone.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {Object} a axes of the face
 * @param {number} v where, from the eyes (in half faces, down to the chin when positive)
 * @param {number} rx half width of the patch (in half faces)
 * @param {number} ry half height of the patch (in half faces)
 * @returns {number[]} [L, a, b]
 */
function mysFaceTone(g, a, v, rx, ry) {
  const L = [], R = rx * a.r, cx = a.ex - a.uy * v * a.r, cy = a.ey + a.ux * v * a.r,
    st = Math.max(1, R / 12);
  for (let dy = -R; dy <= R; dy += st) {
    for (let dx = -R; dx <= R; dx += st) {
      const x = Math.round(cx + dx), y = Math.round(cy + dy);
      if (x < 0 || y < 0 || x >= g.w || y >= g.h || !mysFaceIn(a, dx, dy, R, ry * a.r)) continue;
      const i = (y * g.w + x) * 3;
      L.push(mysLab(g.rgb[i], g.rgb[i + 1], g.rgb[i + 2]));
    }
  }
  return [0, 1, 2].map((c) => L.map((q) => q[c]).sort((p, q) => p - q)[L.length >> 1] || 0);
}

/**
 * Distance between two colours for skin and hair: the lightness counts for a third (shadows).
 * @param {number[]} p [L, a, b]
 * @param {number[]} q [L, a, b]
 * @returns {number} distance
 */
function mysFaceFar(p, q) {
  return Math.hypot((p[0] - q[0]) / 3, p[1] - q[1], p[2] - q[2]);
}

/**
 * The part a point belongs to, for one face, once it is known to be on the person. Below the chin
 * only what has the colour of the hair is hair: a collar is not.
 * @param {Object} a axes of the face
 * @param {number[]} p its six points
 * @param {number} x column
 * @param {number} y row
 * @param {number} ds distance to the colour of the skin
 * @param {number} dh distance to the colour of the hair
 * @returns {number} part: 0, 2, 3 or 4
 */
function mysFacePart(a, p, x, y, ds, dh) {
  const r = a.r, up = r * 0.12;
  /* a little above the eye: the eyebrow counts too */
  for (let e = 0; e < 4; e += 2) {
    if (mysFaceIn(a, x - p[e] - a.uy * up, y - p[e + 1] + a.ux * up, r * 0.36, r * 0.3)) return 4;
  }
  if (mysFaceIn(a, x - a.mx, y - a.my, r * 0.5, r * 0.26)) return 4;
  const cx = (a.ex + a.mx) / 2, cy = (a.ey + a.my) / 2;
  if (mysFaceIn(a, x - cx, y - cy, r * 0.72, r * 0.85)) return 3;
  const far = Math.hypot(x - cx, y - cy) / r, v = ((y - a.ey) * a.ux - (x - a.ex) * a.uy) / r;
  if (ds < 11 && far < 4) return 3;
  return far < 3.4 && (v < 0.9 ? far < 2.6 : dh < 9 && dh < ds) ? 2 : 0;
}
