/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The reflection of the light in an eye: where the photo shows it, and where to draw it.
 */

/**
 * The brightest small spot of the iris, when it stands out from the pupil and from the iris too:
 * the reflection of the light.
 * @param {Object} st state
 * @param {{x: number, y: number, r: number}} o iris
 * @returns {?{x: number, y: number}} its centre, or null
 */
function mysFaceSpark(st, o) {
  const spot = mysFaceRing(0, 0.13 * o.r), out = mysFaceRing(0.25 * o.r, 0.4 * o.r);
  const dark = mysFaceLight(st, o.x, o.y, mysFaceRing(0, 0.9 * o.r)) + 5;
  const iris = mysFaceIrisTone(st, o) + 6;
  let best = null, top = 5;
  for (let j = -7; j <= 4; j++) {
    for (let i = -6; i <= 6; i++) {
      if (i * i + j * j > 49) continue;
      const x = o.x + i * 0.1 * o.r, y = o.y + j * 0.1 * o.r;
      const near = mysFaceLight(st, x, y, out);
      const lit = mysFaceLight(st, x, y, spot), v = lit - near - 0.5 * Math.hypot(i, j);
      if (v > top && near < dark && lit > iris) { top = v; best = { x, y }; }
    }
  }
  return best;
}

/**
 * Move a reflection that falls in the middle of the pupil to its edge, as portrait painters do:
 * both then have room.
 * @param {?{x: number, y: number}} p reflection
 * @param {{x: number, y: number}} o iris
 * @param {number} r radius of the pupil
 * @returns {?{x: number, y: number}} reflection
 */
function mysFaceEdge(p, o, r) {
  if (!p || !r) return p;
  const dx = p.x - o.x, dy = p.y - o.y || -0.01, far = Math.hypot(dx, dy);
  return far >= r ? p : { x: o.x + (dx * r) / far, y: o.y + (dy * r) / far };
}
