/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file How noisy a photo is, read on the paper itself, so that the ink test can be as strict as the picture allows.
 */

/**
 * Reads the noise on the paper-like pixels (one in nine): the median step between the two neighbours of a pixel, which is what the edge test
 * looks at, and the median distance from the colour that is not ink, both in Lab on the blurred planes. A sharp photo gives values near
 * zero; a photo taken in a dark room gives large ones, and the fixed thresholds of the ink test would take the paper for ink.
 * @param {Float32Array[]} p - the blurred L, a and b planes
 * @param {Scan} d - the scan (W and H)
 * @param {Uint8Array} mask - paper-like pixels
 * @param {number[]} ref - Lab colour that is not ink
 * @returns {{step: number, dist: number}} the two medians; zero when there is too little paper to tell
 */
function detNoise(p, d, mask, ref) {
  const { W, H } = d, [bL, bA, bB] = p, steps = [], dists = [];
  for (let y = 1; y < H - 1; y += 3) for (let x = 1; x < W - 1; x += 3) {
    const i = y * W + x;
    if (!mask[i]) continue;
    const dl = ref[0] - bL[i], da = bA[i] - ref[1], db = bB[i] - ref[2];
    dists.push(Math.sqrt(dl * dl + da * da + db * db));
    for (const o of [1, W]) steps.push(Math.hypot(bL[i + o] - bL[i - o], bA[i + o] - bA[i - o], bB[i + o] - bB[i - o]));
  }
  return dists.length < 300 ? { step: 0, dist: 0 } : { step: detMedian(steps), dist: detMedian(dists) };
}
