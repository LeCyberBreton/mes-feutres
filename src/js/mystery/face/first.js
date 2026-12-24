/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The markers kept for the irises and the teeth: few pixels, but they make a person
 * recognisable, so their colours are on the page whatever the rest of the photo asks for.
 */

/**
 * The pixels of the irises, of the pupils, and of the teeth and white of the eyes, of one face.
 * @param {Object} st state (cls)
 * @param {Object} f face
 * @returns {number[][]} pixels of each
 */
function mysFaceSpots(st, f) {
  const b = mysFaceBox(st, f.x, f.y, f.r * 1.6), out = [[], [], []];
  for (let y = b[1]; y < b[3]; y++) {
    for (let x = b[0]; x < b[2]; x++) {
      const i = y * st.w + x, k = [9, 7, 6].indexOf(st.cls[i]);
      if (k >= 0) out[k].push(i);
    }
  }
  return out;
}

/**
 * The closest markers to the dark, middle and light tones of the irises and of the teeth.
 * @param {Object} st state (cls, flab, cat, faces, plan)
 * @returns {number[]} indices in the catalogue, each once
 */
function mysFaceFirst(st) {
  const out = new Set(), s2 = st.plan.s * st.plan.s, L = (i) => st.flab[3 * i];
  for (const spot of st.faces.flatMap((f) => mysFaceSpots(st, f))) {
    if (spot.length * s2 < 1.5) continue;             /* too small for a zone: nothing to keep */
    spot.sort((a, b) => L(a) - L(b));
    for (const part of [0.25, 0.5, 0.75]) {
      const mid = L(spot[Math.floor(spot.length * part)]), q = [0, 0, 0];
      const near = spot.filter((i) => Math.abs(L(i) - mid) < 4);
      for (const i of near) for (let c = 0; c < 3; c++) q[c] += st.flab[3 * i + c] / near.length;
      const far = st.cat.map((k) => mysDe00(...q, ...k.lab));
      out.add(far.indexOf(Math.min(...far)));
    }
  }
  return Array.from(out);
}
