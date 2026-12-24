/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The distance map after a merge pass, computed again only near the zones that changed,
 * with a proof for every value kept (else the caller computes the whole map with mysDist).
 */

/**
 * Rectangles to compute again: around each box of mysRezone, the window where a distance may
 * change (its free radius D plus one pixel) and a crop twice as wide; touching crops are joined.
 * @param {Object} st state (w, h)
 * @param {Object} r result of mysRezone
 * @param {Float32Array} rad free radius per old zone (mysPeaks r)
 * @returns {number[][]} [x0, y0, x1, y1] of the crop, then of the window, per job
 */
function mysPatchJobs(st, r, rad) {
  const W = st.w, H = st.h, big = new Float32Array(r.z.Z);
  for (let a = 0; a < rad.length; a++) big[r.up[a]] = Math.max(big[r.up[a]], rad[a]);
  let jobs = r.boxes.map((b) => {
    const D = Math.ceil(big[r.up[b[4]]]) + 2, E = 2 * D;
    return [Math.max(0, b[0] - E), Math.max(0, b[1] - E), Math.min(W - 1, b[2] + E),
      Math.min(H - 1, b[3] + E), b[0] - D, b[1] - D, b[2] + D, b[3] + D];
  });
  for (let joined = true; joined;) {
    joined = false;
    const out = [];
    for (const j of jobs) {
      const k = out.find((o) => o[0] <= j[2] && j[0] <= o[2] && o[1] <= j[3] && j[1] <= o[3]);
      if (!k) { out.push(j); continue; }
      for (let t = 0; t < 8; t++) k[t] = t % 4 < 2 ? Math.min(k[t], j[t]) : Math.max(k[t], j[t]);
      joined = true;
    }
    jobs = out;
  }
  return jobs;
}

/**
 * Bring st.dist up to date after mysRezone. Borders only disappear in a pass, inside the boxes of
 * the zones that changed colour (one pixel around), and the nearest border of a pixel is always
 * one of its own zone: so a distance only changes within the free radius of such a box, in its
 * zone. Each window is computed again on its crop; a value is kept only when no border outside
 * the crop could be nearer. Too large crops, or a value that cannot be proved: nothing decided.
 * @param {Object} st state (w, h, dist for the zones before the pass)
 * @param {Object} r result of mysRezone
 * @param {Float32Array} rad free radius per old zone (mysPeaks r)
 * @returns {boolean} true when st.dist is now the one of mysDist (false: maybe partly written)
 */
function mysDistPatch(st, r, rad) {
  const W = st.w, H = st.h, zid = r.z.zid, jobs = mysPatchJobs(st, r, rad);
  const area = jobs.reduce((s, q) => s + (q[2] - q[0] + 1) * (q[3] - q[1] + 1), 0);
  if (area > (W * H) / 2) return false;
  for (const q of jobs) {
    const cw = q[2] - q[0] + 1, ch = q[3] - q[1] + 1, f = new Float32Array(cw * ch);
    for (let y = q[1], j = 0; y <= q[3]; y++) {
      for (let x = q[0], i = y * W + x; x <= q[2]; x++, i++, j++) {
        const c = zid[i], edge = x === 0 || y === 0 || x === W - 1 || y === H - 1 ||
          zid[i - 1] !== c || zid[i + 1] !== c || zid[i - W] !== c || zid[i + W] !== c;
        f[j] = edge ? 0 : 1e20;
      }
    }
    const d = mysEdt2(f, cw, ch), x0 = Math.max(q[0], q[4]), x1 = Math.min(q[2], q[6]);
    for (let y = Math.max(q[1], q[5]); y <= Math.min(q[3], q[7]); y++) {
      for (let x = x0; x <= x1; x++) {
        const v = d[(y - q[1]) * cw + x - q[0]], gap = Math.min(q[0] ? x - q[0] + 1 : Infinity,
          q[2] < W - 1 ? q[2] - x + 1 : Infinity, q[1] ? y - q[1] + 1 : Infinity,
          q[3] < H - 1 ? q[3] - y + 1 : Infinity);
        if (v > gap) return false;
        st.dist[y * W + x] = v;
      }
    }
  }
  return true;
}
