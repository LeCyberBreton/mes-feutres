/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Size mode: each zone is coloured with a marker of the group that suits its size (small
 * zones: one range, large zones: another), by swapping palette entries for their twin.
 */

/**
 * Whether the size mode is on for this run: a threshold and markers of both groups.
 * @param {Object} st state (o.sizeTh, cat)
 * @returns {boolean} true when zones are coloured by size
 */
function mysSizeOn(st) {
  const has = (g) => st.cat.some((e) => e.grp === g);
  return st.o.sizeTh > 0 && has('s') && has('b');
}

/**
 * Remember the colouring of the zones as the palette stage left it, and the size of each zone in
 * mm² (the size of the shape before the mystery cut, for a cell). Call once the zones are final.
 * @param {Object} st state after the merge and the cut; st.sz is set when size mode is on
 */
function mysSizeInit(st) {
  if (!mysSizeOn(st)) return;
  const z = st.zones, z0 = st.zones0, k2 = st.plan.s * st.plan.s, mm2 = new Float32Array(z.Z);
  for (let k = 0; k < z.Z; k++) mm2[k] = (z0 ? z0.area[z.up[k]] : z.area[k]) * k2;
  st.sz = { mm2, pal: st.pal.slice(), lab: Uint8Array.from(z.lab), pen: st.pen, paper: st.paper };
  mysSizeApply(st, st.o.sizeTh);
}

/**
 * Colour the zones for a size threshold (mm²): a zone smaller than it takes a marker of the
 * small-zones group, any other a marker of the large-zones group. A palette colour whose zones all
 * need the other group changes its marker; one with both sizes gets a second entry (while the
 * palette has room). Starts again from the colouring of mysSizeInit, so the threshold can change.
 * @param {Object} st state with st.sz
 * @param {number} th size threshold in mm²
 */
function mysSizeApply(st, th) {
  const z = st.zones, b = st.sz, pal = b.pal.slice(), lab = Uint8Array.from(b.lab);
  const k0 = pal.length, ink = mysInk(), cap = Math.max(st.o.colors, k0);
  const at = new Map(pal.map((e, i) => [e, i])), ok = new Int32Array(k0), bad = new Int32Array(k0);
  const own = (c) => c < k0 && c !== ink && c !== b.pen && c !== b.paper && pal[c].grp;
  const need = (k) => (b.mm2[k] < th ? 's' : 'b');
  for (let k = 0; k < z.Z; k++) {
    if (own(lab[k])) (need(k) === pal[lab[k]].grp ? ok : bad)[lab[k]]++;
  }
  const to = new Int32Array(k0).fill(-1);
  for (let c = 0; c < k0; c++) {
    const t = bad[c] ? mysTwin(st, b.pal[c]) : null;
    if (!t) continue;
    let j = at.has(t) ? at.get(t) : -1;
    if (!ok[c] && j < 0) { pal[c] = t; at.set(t, c); continue; }
    if (j < 0 && pal.length < cap) { j = pal.length; pal.push(t); at.set(t, j); }
    to[c] = j;
  }
  for (let k = 0; k < z.Z; k++) {
    const c = lab[k];
    if (own(c) && to[c] >= 0 && need(k) !== b.pal[c].grp) lab[k] = to[c];
  }
  mysSizeFinish(st, pal, lab);
}

/**
 * Keep the palette entries that a zone (or the lead, or the paper) still uses, renumber the
 * labels and write them to the zones and to the pixels.
 * @param {Object} st state
 * @param {Array} pal the palette before clean-up
 * @param {Uint8Array} lab the colour of each zone
 */
function mysSizeFinish(st, pal, lab) {
  const z = st.zones, ink = mysInk(), n = st.w * st.h, b = st.sz, out = [];
  const used = new Uint8Array(pal.length), map = new Uint8Array(pal.length);
  for (let k = 0; k < z.Z; k++) if (lab[k] !== ink) used[lab[k]] = 1;
  [b.pen, b.paper].forEach((c) => { if (c != null) used[c] = 1; });
  pal.forEach((e, c) => { if (used[c]) { map[c] = out.length; out.push(e); } });
  for (let k = 0; k < z.Z; k++) z.lab[k] = lab[k] === ink ? ink : map[lab[k]];
  for (let i = 0; i < n; i++) if (st.lab[i] !== ink) st.lab[i] = z.lab[z.zid[i]];
  st.pal = out;
  st.pen = b.pen == null ? b.pen : map[b.pen];
  st.paper = b.paper == null ? b.paper : map[b.paper];
}
