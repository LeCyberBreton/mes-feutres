/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Open the light lines around a zone that they wall in on every side when the zone has no
 * room for its number. The strings and frets of a guitar neck make such cells: without this the
 * cell became a line too, then a white patch of paper. Opened, it joins the cells beyond the line.
 */

/**
 * Give the light-line pixels next to the listed zones the label of the nearest zone pixel, so the
 * next flood joins each listed zone with what lies beyond its walls.
 * @param {Object} st state (lab, w, h, o, plan); lab is modified in place
 * @param {Object} z zones from mysFlood (zid matching the zones listed)
 * @param {number[]} open walled zones without room
 * @returns {number} number of zones opened (0 when the list is empty)
 */
function mysUnwall(st, z, open) {
  if (!open.length) return 0;
  const n = st.w * st.h, ink = mysInk(), mark = new Uint8Array(z.Z), cell = new Float32Array(n);
  for (const a of open) mark[a] = 1;
  for (let i = 0; i < n; i++) if (mark[z.zid[i]]) cell[i] = 1;
  const pad = Math.max(1, Math.round(st.o.lineMm / st.plan.s)) + 1;
  const near = mysSpread(cell, st.w, st.h, pad, true), known = new Uint8Array(n);
  for (let i = 0; i < n; i++) known[i] = st.lab[i] === ink && near[i] ? 0 : 1;
  mysFill(st.lab, known, st.w, st.h);
  return open.length;
}
