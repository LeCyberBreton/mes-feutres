/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The palette of a page with faces, and the label of each pixel.
 */

/**
 * The palette: the markers of the faces, then those of the scene. A marker used by both is listed
 * twice until the zones are made, so a face never melts into a wall of the same colour.
 * @param {Object} st state
 */
function mysFacePalette(st) {
  mysFaceClass(st);
  const P = mysFaceShares(), W = mysFaceSettings().pal, none = new Set(),
    max = Math.min(st.o.colors, st.cat.length);
  const near = mysFaceColours(st, (i) => W[st.cls[i]]),
    far = mysFaceColours(st, (i) => (st.part[i] ? 0 : 1));
  const f = mysFaceGreedy(near, st.cat, { max: Math.max(3, Math.round(max * P.share)), sep: P.sep,
    gain: 0.0006, free: none, first: mysFaceFirst(st) });
  const r = far.m ? mysFaceGreedy(far, st.cat,
    { max: max - f.length, sep: P.scene, gain: 0.002, free: new Set(f) }) : [];
  const all = f.map((j) => [j, 0]).concat(r.map((j) => [j, 1]))
    .sort((a, b) => st.cat[b[0]].lab[0] - st.cat[a[0]].lab[0]);
  st.hist = [near.h, far.h];
  st.pal = all.map((e) => st.cat[e[0]]);
  st.own = [0, 1].map((k) => all.map((e, i) => (e[1] === k ? i : -1)).filter((i) => i >= 0));
}

/**
 * Label each pixel: the faces with their markers, the scene with its own.
 * @param {Object} st state
 */
function mysFaceAssign(st) {
  const n = st.w * st.h, [f, r] = [0, 1].map((k) => mysFaceNear(st.hist[k], st.pal, st.own[k]));
  st.lab = new Uint8Array(n);
  for (let i = 0; i < n; i++) st.lab[i] = (st.part[i] ? f : r)(st.rgb, 3 * i);
}

/**
 * The nearest marker of a list, by colour cell.
 * @param {Object} h histogram
 * @param {Array} pal palette
 * @param {number[]} own palette numbers of the markers of the list
 * @returns {function(Uint8ClampedArray, number): number} (pixels, offset) → palette number
 */
function mysFaceNear(h, pal, own) {
  const near = mysAssign(h, null, 0, own.map((i) => pal[i]), true).map((i) => own[i]);
  const b = h.bits, sh = 8 - b;
  return (q, p) =>
    near[h.slot[((q[p] >> sh) << (2 * b)) | ((q[p + 1] >> sh) << b) | (q[p + 2] >> sh)]];
}
