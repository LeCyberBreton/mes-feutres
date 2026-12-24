/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Walk the lattice into chains: every shared border is followed exactly once.
 */

/**
 * Follow one chain from vertex (x0, y0) along direction d0, marking its edges as visited.
 * A chain stops at the first vertex whose degree is not 2 (junction or frame contact).
 * @param {Object} m masks from mysMasks
 * @param {number} x0 start vertex x
 * @param {number} y0 start vertex y
 * @param {number} d0 first direction
 * @returns {{pts: Float32Array, closed: boolean}} vertices x, y, x, y, ...; a closed loop does
 *   not repeat its first vertex
 */
function mysTrace(m, x0, y0, d0) {
  const pts = [x0, y0];
  let x = x0, y = y0, d = d0, closed = false;
  for (;;) {
    m.e[mysEdgeIdx(m, x, y, d)] |= 2;
    x += d === 1 ? 1 : d === 3 ? -1 : 0;
    y += d === 2 ? 1 : d === 0 ? -1 : 0;
    const deg = mysDegree(m, x, y);
    if (x === x0 && y === y0) {
      closed = deg === 2;
      if (!closed) pts.push(x, y);
      break;
    }
    pts.push(x, y);
    if (deg !== 2) break;
    d = mysNextDir(m, x, y, d);
    if (d < 0) break;
  }
  return { pts: Float32Array.from(pts), closed };
}

/**
 * Extract all chains: first those that start at a junction or frame contact, then the
 * remaining closed loops (islands). Each lattice edge ends up in exactly one chain.
 * @param {Object} m masks from mysMasks (the visited bits are modified)
 * @returns {Array<{pts: Float32Array, closed: boolean}>} chains
 */
function mysChains(m) {
  const w = m.w, h = m.h, e = m.e, out = [];
  for (let y = 0; y <= h; y++) {
    for (let x = 0; x <= w; x++) {
      const deg = mysDegree(m, x, y);
      if (deg === 0 || deg === 2) continue;
      for (let d = 0; d < 4; d++) {
        const i = mysEdgeIdx(m, x, y, d);
        if (i >= 0 && e[i] === 1) out.push(mysTrace(m, x, y, d));
      }
    }
  }
  for (let i = 0; i < e.length; i++) {
    if (e[i] !== 1) continue;
    const j = i < m.vo ? i : i - m.vo;
    if (i < m.vo) out.push(mysTrace(m, j % w, Math.floor(j / w), 1));
    else out.push(mysTrace(m, j % (w + 1), Math.floor(j / (w + 1)), 2));
  }
  return out;
}
