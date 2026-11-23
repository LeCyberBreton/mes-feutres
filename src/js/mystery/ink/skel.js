/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Centre line of a mask: Zhang-Suen thinning, then removal of staircase corner pixels.
 */

/**
 * One Zhang-Suen sub-iteration: delete the removable border pixels of the given kind.
 * @param {Uint8Array} s skeleton, modified in place
 * @param {number} w width
 * @param {number} h height
 * @param {number} k 0 or 1, the two sub-iterations
 * @returns {boolean} true when a pixel was removed
 */
function mysZsPass(s, w, h, k) {
  const del = [];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!s[i]) continue;
      const p = [s[i - w], s[i - w + 1], s[i + 1], s[i + w + 1]];
      p.push(s[i + w], s[i + w - 1], s[i - 1], s[i - w - 1]);
      const b = p.reduce((a, v) => a + v, 0);
      let a = 0;
      for (let j = 0; j < 8; j++) if (!p[j] && p[(j + 1) % 8]) a++;
      if (b < 2 || b > 6 || a !== 1) continue;
      const c1 = k ? p[0] * p[2] * p[6] : p[0] * p[2] * p[4];
      const c2 = k ? p[0] * p[4] * p[6] : p[2] * p[4] * p[6];
      if (!c1 && !c2) del.push(i);
    }
  }
  for (const i of del) s[i] = 0;
  return del.length > 0;
}

/**
 * Remove the corner pixel of every staircase step (a pixel with exactly one horizontal and one
 * vertical neighbour): the two neighbours stay joined diagonally, and the line is 1 pixel wide.
 * @param {Uint8Array} s skeleton, modified in place
 * @param {number} w width
 * @param {number} h height
 */
function mysSkelCorners(s, w, h) {
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!s[i]) continue;
      const v = s[i - w] + s[i + w], hz = s[i - 1] + s[i + 1];
      if (v === 1 && hz === 1 && s[i - w - 1] + s[i - w + 1] + s[i + w - 1] + s[i + w + 1] <= 2) {
        const dx = s[i - 1] ? -1 : 1, dy = s[i - w] ? -1 : 1;
        if (s[i + dy * w + dx]) s[i] = 0;
      }
    }
  }
}

/**
 * Thin a mask to a 1 pixel wide centre line.
 * @param {Uint8Array} mask 1 where there is ink
 * @param {number} w width
 * @param {number} h height
 * @returns {Uint8Array} skeleton (a new array)
 */
function mysSkeleton(mask, w, h) {
  const s = Uint8Array.from(mask);
  for (let x = 0; x < w; x++) s[x] = s[(h - 1) * w + x] = 0;
  for (let y = 0; y < h; y++) s[y * w] = s[y * w + w - 1] = 0;
  let go = true;
  for (let it = 0; go && it < 200; it++) go = mysZsPass(s, w, h, 0) | mysZsPass(s, w, h, 1);
  mysSkelCorners(s, w, h);
  return s;
}
