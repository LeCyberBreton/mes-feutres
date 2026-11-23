/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Walk a 1 pixel wide skeleton into chains of vertices.
 */

/**
 * Set neighbours (8-connected) of a pixel, the 4-connected ones first.
 * @param {Uint8Array} s skeleton
 * @param {number} i pixel index
 * @param {number} w width
 * @param {number} h height
 * @returns {number[]} neighbour indices
 */
function mysSkelNb(s, i, w, h) {
  const x = i % w, y = (i - x) / w, out = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const xx = x + dx, yy = y + dy;
    if (xx >= 0 && yy >= 0 && xx < w && yy < h && s[yy * w + xx]) out.push(yy * w + xx);
  }
  return out;
}

/**
 * Follow the line from pixel `a`, marking what it passes. At a fork it takes the first free
 * neighbour; the other branches are walked later from their own end. When the line stops next to
 * an already walked pixel, that pixel is added so that branches stay joined.
 * @param {Uint8Array} s skeleton
 * @param {Uint8Array} seen visited flags, updated
 * @param {number} a start pixel
 * @param {number} w width
 * @param {number} h height
 * @returns {number[]} pixel indices from a onwards
 */
function mysSkelFollow(s, seen, a, w, h) {
  const run = [a];
  seen[a] = 1;
  for (let cur = a, go = true; go;) {
    const nb = mysSkelNb(s, cur, w, h), free = nb.filter((j) => !seen[j]);
    if (free.length) {
      cur = free[0];
      seen[cur] = 1;
      run.push(cur);
    } else {
      const join = nb.find((j) => j !== run[run.length - 2] && j !== cur);
      if (join !== undefined && run.length > 2) run.push(join);
      go = false;
    }
  }
  return run;
}

/**
 * Chains of a skeleton as the trace stage makes them ({pts, closed}), vertices at pixel centres.
 * Lines start at their ends first, then wherever pixels are left (loops, inner branches).
 * @param {Uint8Array} s skeleton
 * @param {number} w width
 * @param {number} h height
 * @returns {Array<{pts: Float32Array, closed: boolean}>} chains of 2 or more vertices
 */
function mysSkelChains(s, w, h) {
  const seen = new Uint8Array(s.length), out = [];
  const emit = (run) => {
    if (run.length < 2) return;
    const f = new Float32Array(run.length * 2);
    run.forEach((p, k) => { f[2 * k] = (p % w) + 0.5; f[2 * k + 1] = Math.floor(p / w) + 0.5; });
    out.push({ pts: f, closed: false });
  };
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < s.length; i++) {
      if (!s[i] || seen[i] || (pass === 0 && mysSkelNb(s, i, w, h).length !== 1)) continue;
      const run = mysSkelFollow(s, seen, i, w, h);
      if (pass === 1 && run.length > 1) {
        const back = mysSkelFollow(s, seen, i, w, h).slice(1);
        emit(back.reverse().concat(run));
      } else emit(run);
    }
  }
  return out;
}
