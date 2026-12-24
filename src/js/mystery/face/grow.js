/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Room for the numbers of the eyes and teeth: a zone a little too small there grows by a few
 * tenths of a millimetre, as a painter would do, instead of melting into the skin.
 */

/**
 * Zones of the eyes and teeth that cannot hold their number but are worth keeping.
 * @param {Object} st state (lab, cls, plan)
 * @param {Object} z zones from mysFlood
 * @param {Int32Array} spots number spots (-1: none)
 * @returns {Uint8Array} 1 for each of these zones
 */
function mysFaceTight(st, z, spots) {
  const n = new Float32Array(z.Z), least = (0.35 * st.o.minAreaMm2) / (st.plan.s * st.plan.s);
  for (let i = 0; i < z.zid.length; i++) if (st.cls[i] > 4) n[z.zid[i]]++;
  return Uint8Array.from(n, (v, i) => (spots[i] < 0 && 2 * v > z.area[i] && v > least &&
    z.lab[i] !== mysInk() ? 1 : 0));
}

/**
 * Grow those zones pixel by pixel, at most `mm` on each side; two of them never eat each other,
 * but a pupil may take from its iris.
 * @param {Object} st state (lab, cls, part, plan, w, h); st.lab changes
 * @param {number} mm largest growth
 */
function mysFaceGrow(st, mm) {
  const w = st.w, n = w * st.h;
  for (let step = Math.round(mm / st.plan.s); step > 0; step--) {
    const z = mysFlood(st.lab, w, st.h), on = mysFaceTight(st, z, mysSpots(st, z, mysPoles(st, z)));
    if (!on.includes(1)) return;
    const lab = Uint8Array.from(st.lab);
    for (let i = w; i < n - w; i++) {
      if (!st.part[i] || on[z.zid[i]] || st.cls[i] === 7 || st.cls[i] === 8) continue;
      const j = [i - 1, i + 1, i - w, i + w]
        .find((k) => on[z.zid[k]] && (st.cls[i] < 7 || st.cls[k] === 7));
      if (j === undefined) continue;
      lab[i] = st.lab[j];
      st.cls[i] = st.cls[j];                          /* and its colour: the mean stays true */
      st.flab.copyWithin(3 * i, 3 * j, 3 * j + 3);
    }
    st.lab = lab;
  }
}
