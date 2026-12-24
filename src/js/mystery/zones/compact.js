/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Palette bookkeeping around the merge step.
 */

/**
 * Pairwise CIEDE2000 distances between the palette colours (stored as st.pde, k x k).
 * @param {Object} st state with `pal`
 */
function mysPalDe(st) {
  const k = st.pal.length, m = new Float32Array(k * k);
  for (let i = 0; i < k; i++) {
    for (let j = 0; j < k; j++) {
      const a = st.pal[i].lab, b = st.pal[j].lab;
      m[i * k + j] = i === j ? 0 : mysDe00(a[0], a[1], a[2], b[0], b[1], b[2]);
    }
  }
  st.pde = m;
}

/**
 * Drop the palette colours that no zone uses any more and renumber the labels.
 * @param {Object} st state (lab, zones, pal)
 */
function mysCompact(st) {
  const k = st.pal.length, z = st.zones, used = new Uint8Array(k);
  for (let i = 0; i < z.Z; i++) if (z.lab[i] !== mysInk()) used[z.lab[i]] = 1;
  const map = new Uint8Array(k), pal = [];
  for (let c = 0; c < k; c++) {
    if (used[c]) { map[c] = pal.length; pal.push(st.pal[c]); }
  }
  const ink = mysInk();
  for (let i = 0; i < st.lab.length; i++) if (st.lab[i] !== ink) st.lab[i] = map[st.lab[i]];
  for (let i = 0; i < z.Z; i++) if (z.lab[i] !== mysInk()) z.lab[i] = map[z.lab[i]];
  st.pal = pal;
}
