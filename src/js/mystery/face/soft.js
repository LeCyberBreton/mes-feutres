/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Softens the skin: there are few flesh-coloured markers, and flat colours side by side look
 * harder than the photo, so its tones are brought a little closer to the middle one.
 */

/**
 * How much of the relief of a skin to keep: all of it when the light is flat, 80 % when it is
 * hard.
 * @param {Object} st state (cls, flab, w)
 * @param {number[]} b box of the face [x0, y0, x1, y1)
 * @returns {number} share kept, 0.8 to 1
 */
function mysFaceRelief(st, b) {
  let n = 0, s = 0, s2 = 0;
  for (let y = b[1]; y < b[3]; y += 2) {
    for (let x = b[0]; x < b[2]; x += 2) {
      const i = y * st.w + x, L = st.flab[3 * i];
      if (st.cls[i] === 3) { n++; s += L; s2 += L * L; }
    }
  }
  const sd = n ? Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2)) : 0;
  return Math.min(1, Math.max(0.8, 1 - (sd - 6) * 0.03));
}

/**
 * Bring the skin of a face closer to its middle colour. Eyes, lips, brows, teeth and hair do not
 * change.
 * @param {Object} st state (cls, soft: pixels already done, for close faces); st.flab changes
 * @param {Object} f face
 * @param {number[]} mid middle colour of the skin [L, a, b]
 */
function mysFaceSoft(st, f, mid) {
  const k = mysFaceRelief(st, mysFaceBox(st, f.x, f.y, f.r * 1.1)), done = st.soft;
  const b = mysFaceBox(st, f.x, f.y, f.r * 4.6);
  for (let y = b[1]; y < b[3]; y++) {
    for (let x = b[0]; x < b[2]; x++) {
      const i = y * st.w + x;
      if (st.cls[i] !== 3 || done[i]) continue;
      const keep = st.flab[3 * i] < mid[0] ? k : 0.9 * k;
      done[i] = 1;
      for (let c = 0; c < 3; c++) {
        const v = st.flab[3 * i + c];
        st.flab[3 * i + c] = mid[c] + (c ? 0.9 * k : keep) * (v - mid[c]);
      }
    }
  }
}
