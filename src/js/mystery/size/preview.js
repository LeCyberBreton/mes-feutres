/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Size mode: the size of the zone under each point of the drawing, at a small scale, so a
 * threshold can be tried (and the small zones hatched) without computing the page again.
 */

/**
 * The size (mm²) of the zone under every point of the drawing, at most 480 points wide (no colour:
 * the page stays a surprise), and the size of every zone that carries a marker.
 * @param {Object} st state with st.sz
 * @returns {{w: number, h: number, mm2: Float32Array, zones: Float32Array}} preview
 */
function mysSizePreview(st) {
  const w = st.w, h = st.h, pw = Math.min(w, 480), ph = Math.max(1, Math.round((h * pw) / w));
  const z = st.zones, ink = mysInk(), mm2 = new Float32Array(pw * ph), list = [];
  for (let y = 0; y < ph; y++) {
    for (let x = 0; x < pw; x++) {
      const i = Math.floor((y * h) / ph) * w + Math.floor((x * w) / pw);
      mm2[y * pw + x] = st.sz.mm2[z.zid[i]];
    }
  }
  for (let k = 0; k < z.Z; k++) {
    const c = z.lab[k];
    if (c !== ink && c !== st.pen && c !== st.paper) list.push(st.sz.mm2[k]);
  }
  return { w: pw, h: ph, mm2, zones: Float32Array.from(list) };
}
