/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Finds the irises of a face.
 */

/**
 * Mean lightness of the photo over points around a centre.
 * @param {Object} st state (flab, w, h)
 * @param {number} x centre column
 * @param {number} y centre row
 * @param {number[][]} pts offsets [dx, dy]
 * @returns {number} mean L (50 outside the faces)
 */
function mysFaceLight(st, x, y, pts) {
  let s = 0;
  for (const [dx, dy] of pts) {
    const i = Math.round(y + dy) * st.w + Math.round(x + dx);
    s += st.part[i] ? st.flab[3 * i] : 50;
  }
  return s / pts.length;
}

/**
 * Points of a ring, or of its two sides only (where the white of the eye is).
 * @param {number} r0 inner radius
 * @param {number} r1 outer radius
 * @param {boolean} sides keep the left and right sides only
 * @returns {number[][]} offsets [dx, dy]
 */
function mysFaceRing(r0, r1, sides) {
  const out = [];
  for (let k = 0; k < 4; k++) {
    const r = r0 + ((k + 0.5) * (r1 - r0)) / 4;
    for (let a = 0; a < 24; a++) {
      const t = (a * Math.PI) / 12;
      if (!sides || Math.abs(Math.sin(t)) < 0.55) out.push([r * Math.cos(t), r * Math.sin(t)]);
    }
  }
  return out;
}

/**
 * Find an iris: the dark disc with the lightest sides, close to the point of the eye. Its size
 * hardly changes from one person to another: about a tenth of the distance between the eyes.
 * @param {Object} st state
 * @param {Object} f face
 * @param {number} e 0 for the left eye, 2 for the right one
 * @returns {{x: number, y: number, r: number, gain: number}} disc, and how much darker it is than
 *   its sides
 */
function mysFaceIris(st, f, e) {
  const p = f.p, d = Math.max(Math.hypot(p[2] - p[0], p[3] - p[1]), 0.8 * f.r), step = 0.022 * d;
  let best = { gain: -999 };
  for (const k of [0.082, 0.093, 0.105]) {
    const r = k * d, disc = mysFaceRing(0, 0.9 * r), side = mysFaceRing(1.1 * r, 1.4 * r, true);
    for (let j = -5; j <= 5; j++) {
      for (let i = -6; i <= 6; i++) {
        const x = p[e] + i * step, y = p[e + 1] + j * step;
        if (st.part[Math.round(y) * st.w + Math.round(x)] < 3) continue;           /* hair */
        const gain = mysFaceLight(st, x, y, side) - mysFaceLight(st, x, y, disc) -
          Math.abs(j) * 0.4;
        if (gain > best.gain) best = { x, y, r, gain };
      }
    }
  }
  return best;
}
