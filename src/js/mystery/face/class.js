/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file What each pixel of a face is worth: an error on an iris or on the teeth is seen far more
 * than on a cheek, so those pixels weigh more in the choice of the markers and of the zones.
 */

/**
 * How the faces are treated, by class (0 scene, 2 hair, 3 skin, 4 brows, nose and lips, 5 eyes, 6
 * teeth and white of the eyes, 7 pupil, 8 reflection, 9 iris).
 * @returns {{weight: number[], pal: number[], pair: number[], hue: number, stop: number, least:
 *   number}} weight of an error in the zones, and in the choice of the markers; how much a zone
 *   must keep its difference with its neighbours, and how much more a change of hue counts there
 *   than one of lightness; cost at which zones stop joining; smallest zone (mm²)
 */
function mysFaceSettings() {
  return {
    weight: [0, 0, 2.5, 1, 3, 10, 8, 10, 10, 10], pal: [0, 0, 1, 1.6, 7, 14, 14, 14, 0, 14],
    pair: [0, 0, 0.15, 1.2, 1.2, 0, 0, 0, 0, 0], hue: 2.5, stop: 3, least: 1.2,
  };
}

/**
 * Lab colours of the photo (before any smoothing) on the faces, and the class of each pixel:
 * st.flab and st.cls. The teeth and the white of the eyes are the light and nearly colourless
 * points there, compared with the skin of the same person.
 * @param {Object} st state (grid, rgb, part, faces)
 */
function mysFaceClass(st) {
  const n = st.w * st.h, g = st.grid.rgb, cls = Uint8Array.from(st.part);
  const lab = new Float32Array(3 * n);
  for (let i = 0; i < n; i++) {
    if (cls[i]) lab.set(mysLab(g[3 * i], g[3 * i + 1], g[3 * i + 2]), 3 * i);
  }
  st.cls = cls;
  st.soft = new Uint8Array(n);
  st.flab = lab;
  for (const f of st.faces) {
    const a = mysFaceAxes(f), r = f.r, b = mysFaceBox(st, f.x, f.y, r * 1.6);
    const skin = mysFaceTone(st.grid, a, 0.45, 0.55, 0.33);
    const dull = 0.72 * Math.hypot(skin[1], skin[2]);
    for (let y = b[1]; y < b[3]; y++) {
      for (let x = b[0]; x < b[2]; x++) {
        const i = y * st.w + x;
        if (!cls[i]) continue;
        if (mysFaceIn(a, x - f.p[4], y - f.p[5], r * 0.36, r * 0.32)) cls[i] = 4;
        const eye = [0, 2].some((e) =>
          mysFaceIn(a, x - f.p[e], y - f.p[e + 1], r * 0.24, r * 0.13));
        if (eye) cls[i] = 5;
        if (!eye && !mysFaceIn(a, x - a.mx, y - a.my, r * 0.46, r * 0.24)) continue;
        const q = mysLab(st.rgb[3 * i], st.rgb[3 * i + 1], st.rgb[3 * i + 2]);
        if (Math.hypot(q[1], q[2]) < dull && q[0] > skin[0] - 16) cls[i] = 6;
      }
    }
    mysFaceLook(st, f, skin[0]);
    mysFaceSoft(st, f, skin);
  }
}
