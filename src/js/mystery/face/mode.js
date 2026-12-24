/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The merge stage of the « Visages » mode: zones of the faces drawn from the photo, small
 * zones kept there, larger ones in the scene, and the outline of each face always drawn.
 */

/**
 * What the merge needs to know about each zone: its smallest area, its smallest digits, and what
 * it loses by joining a neighbour (on a face, the difference between the colours of the photo;
 * from a face to the scene, much more).
 * @param {Object} st state (part, plan, flab)
 * @returns {function(Object): {min: Float32Array, k: Float32Array, gap: Function}} for zones z
 */
function mysFaceRules(st) {
  let last = null, out = null;
  return (z) => {
    if (z === last) return out;
    const n = new Float32Array(z.Z), u = new Float64Array(3 * z.Z), a = st.plan.minArea;
    for (let i = 0; i < z.zid.length; i++) {
      if (!st.part[i]) continue;
      const k = z.zid[i];
      n[k]++;
      for (let c = 0; c < 3; c++) u[3 * k + c] += st.flab[3 * i + c];
    }
    for (let i = 0; i < u.length; i++) u[i] /= n[(i / 3) | 0] || 1;
    const on = Uint8Array.from(n, (v, i) => (v * 2 > z.area[i] ? 1 : 0));
    const at = (k) => u.subarray(3 * k, 3 * k + 3);
    const gap = (p, q, d) => (on[p] !== on[q] ? d + 40 : on[p] ? mysDe00(...at(p), ...at(q)) : d);
    last = z;
    out = { gap, min: Float32Array.from(on, (v) => (v ? a : a * 5)),
      k: Float32Array.from(on, (v) => (v ? 0 : 0.7)) };
    return out;
  };
}

/**
 * Draw the zones of the faces, choose their markers, merge what cannot hold a number, then choose
 * the markers of the faces again for the zones as they are now.
 * @param {Object} st state
 */
function mysFaceMerge(st) {
  const cut = mysFaceCells(st), ink = mysInk();
  const to = mysFaceJoinZones(st, mysFaceZones(st, cut.id, cut.Z), mysFaceKind(st, cut.id, cut.Z));
  const keep = () => { st.lab = st.lab.map((v, i) => (st.cls[i] === 8 ? ink : v)); };
  mysFaceMark(st, cut.id.map((v) => (v < 0 ? v : to[v])), cut.Z);
  keep();
  st.face = mysFaceRules(st);
  mysPalDe(st);
  mysFaceGrow(st, 0.4);
  mysMerge(st);
  mysFaceMark(st, st.zones.zid.map((v, i) => (st.part[i] ? v : -1)), st.zones.Z);
  keep();
  mysMergeLoop(st);
  mysFaceRename(st, st.pal.map((c) => st.pal.indexOf(c)));
  mysCompact(st);
  if (st.zones.lab.includes(ink)) {
    const white = mysPaper(st), as = (v) => (v === ink ? white : v);
    st.zones.lab = st.zones.lab.map(as);
    st.lab = st.lab.map(as);
  }
  st.face = null;
  mysSplit(st);
  mysSizeInit(st);
}

/**
 * Give new palette numbers to the zones and the pixels: a marker listed twice becomes one again,
 * and the borders stay.
 * @param {Object} st state
 * @param {ArrayLike<number>} to new number of each old one
 */
function mysFaceRename(st, to) {
  const ink = mysInk(), as = (v) => (v === ink ? v : to[v]);
  st.zones.lab = st.zones.lab.map(as);
  st.lab = st.lab.map(as);
}
