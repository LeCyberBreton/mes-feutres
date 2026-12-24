/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file What makes a look alive: in each eye the iris apart from the pupil, and the reflection of
 * the light left as white paper, where the photo shows it.
 */

/**
 * Lightness of the iris itself: the middle one in its ring, away from the pupil and from the edge.
 * @param {Object} st state
 * @param {{x: number, y: number, r: number}} o iris
 * @returns {number} L
 */
function mysFaceIrisTone(st, o) {
  const all = mysFaceRing(0.5 * o.r, 0.85 * o.r).map((p) => mysFaceLight(st, o.x, o.y, [p]));
  return all.sort((a, b) => a - b)[Math.floor(0.5 * all.length)];
}

/**
 * Mean colour of the photo over some pixels.
 * @param {Object} st state (flab)
 * @param {number[]} at pixels (at least one)
 * @returns {number[]} [L, a, b]
 */
function mysFaceIrisMean(st, at) {
  return [0, 1, 2].map((c) => at.reduce((t, i) => t + st.flab[3 * i + c], 0) / at.length);
}

/**
 * Mark both eyes of a face: 7 pupil, 8 reflection (white paper), 9 iris. A small iris is not cut:
 * the pupil needs room for its number. The colour of the iris is read where no lash, lid or white
 * of the eye tints it, and is the same in both eyes unless they clearly differ.
 * @param {Object} st state (cls, flab, plan); st.cls changes
 * @param {Object} f face
 * @param {number} skin lightness of the skin of this face
 */
function mysFaceLook(st, f, skin) {
  const s = st.plan.s, eyes = [];
  for (const e of [0, 2]) {
    const o = mysFaceIris(st, f, e), R = o.r;
    if (!(o.gain > 6) || R * s < 0.9) continue;
    const tone = mysFaceIrisTone(st, o), own = Math.max(skin - 14, tone + 6);
    const seen = mysFaceSpark(st, o), glow = Math.min(0.3 * R, Math.max(0.17 * R, 0.45 / s));
    const iris = [], clear = [], room = (seen ? 1.4 : 1.1) / s;
    const pupil = R * s < 2.6 ? 0 : Math.max(0.42 * R, room);
    const spark = mysFaceEdge(seen, o, pupil), b = mysFaceBox(st, o.x, o.y, R + 1);
    for (let y = b[1]; y < b[3]; y++) {
      for (let x = b[0]; x < b[2]; x++) {
        const i = y * st.w + x, far = Math.hypot(x - o.x, y - o.y), L = st.flab[3 * i];
        if (!st.part[i] || far > R) continue;
        if (spark && Math.hypot(x - spark.x, y - spark.y) <= glow) st.cls[i] = 8;
        else if (L < own || far < 0.6 * R) st.cls[i] = far <= pupil ? 7 : 9;
        if (st.cls[i] !== 9) continue;
        iris.push(i);
        if (far < 0.88 * R && Math.abs(L - tone) < 6) clear.push(i);
      }
    }
    if (clear.length) eyes.push({ iris, v: mysFaceIrisMean(st, clear) });
  }
  const [a, b] = eyes, same = b && mysDe00(...a.v, ...b.v) < 12;
  for (const o of eyes) {
    const v = same ? a.v.map((q, c) => (q + b.v[c]) / 2) : o.v;
    v[0] = Math.max(v[0], 24);                             /* never as black as the pupil */
    for (const i of o.iris) st.flab.set(v, 3 * i);
  }
}
