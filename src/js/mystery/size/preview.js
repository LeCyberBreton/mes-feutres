/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Size mode: the whole picture at a small scale with the size of the zone under each point,
 * so a threshold can be tried without computing the page again.
 */

/**
 * A small picture of the page as it will be coloured, the size (mm²) of the zone under every pixel
 * of it, and the size of every zone that carries a marker.
 * @param {Object} st state with st.sz
 * @returns {{w: number, h: number, rgba: Uint8ClampedArray, mm2: Float32Array,
 *   zones: Float32Array}} preview
 */
function mysSizePreview(st) {
  const w = st.w, h = st.h, pw = Math.min(w, 260), ph = Math.max(1, Math.round((h * pw) / w));
  const z = st.zones, ink = mysInk(), rgba = new Uint8ClampedArray(pw * ph * 4);
  const mm2 = new Float32Array(pw * ph), list = [];
  for (let y = 0; y < ph; y++) {
    for (let x = 0; x < pw; x++) {
      const i = Math.floor((y * h) / ph) * w + Math.floor((x * w) / pw), j = y * pw + x;
      const e = st.pal[st.lab[i]], c = (e && e.rgb) || [255, 255, 255];
      rgba.set([c[0], c[1], c[2], 255], j * 4);
      mm2[j] = st.sz.mm2[z.zid[i]];
    }
  }
  for (let k = 0; k < z.Z; k++) {
    const c = z.lab[k];
    if (c !== ink && c !== st.pen && c !== st.paper) list.push(st.sz.mm2[k]);
  }
  return { w: pw, h: ph, rgba, mm2, zones: Float32Array.from(list) };
}
