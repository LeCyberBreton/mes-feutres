/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The ink stage: find the lead lines, hide them from the colour stages, wall the zones with
 * them, then draw the lines that no zone border already covers.
 */

/**
 * Detect the ink (st.ink) and replace those pixels, and the ring around them, by the colour of the
 * nearest clean pixel, so that lines never take a place in the palette and never tint the zones.
 * Does nothing when the option `ink` is off.
 * @param {Object} st state (grid, o, plan)
 */
function mysStInk(st) {
  if (st.o.vivid) st.grid = { w: st.w, h: st.h, rgb: mysVivid(st.grid.rgb, st.o.vivid) };
  if (!st.o.ink && !st.o.lineLight) return;
  const w = st.w, h = st.h, n = w * h, s = st.plan.s;
  const ink = st.o.ink ? mysInkMask(st.grid, st.o, s) : new Uint8Array(n);
  if (st.o.lineLight) {
    st.light = mysLightMask(st.grid, st.o, s);
    for (let i = 0; i < n; i++) ink[i] |= st.light[i];
  }
  const known = new Uint8Array(n), src = new Int32Array(n).map((v, i) => i);
  const wide = mysSpread(Float32Array.from(ink), w, h, 1, true);
  for (let i = 0; i < n; i++) known[i] = wide[i] ? 0 : 1;
  mysFill(src, known, w, h);
  const rgb = new Uint8ClampedArray(n * 3);
  for (let i = 0; i < n; i++) rgb.set(st.grid.rgb.subarray(src[i] * 3, src[i] * 3 + 3), i * 3);
  st.ink = ink;
  st.grid = { w, h, rgb };
}

/**
 * Give the ink pixels the reserved label, so the zones are cut along the lines.
 * @param {Object} st state (lab, ink)
 */
function mysInkStamp(st) {
  if (!st.ink) return;
  const ink = mysInk();
  for (let i = 0; i < st.lab.length; i++) if (st.ink[i]) st.lab[i] = ink;
}

/**
 * After the merge: the ink pixels join the nearest zone, so every border falls in the middle of its
 * line. Ink zones stay in the list with their reserved label (they have no pixel left, no number).
 * @param {Object} st state (zones, lab, ink, w, h)
 */
function mysInkSettle(st) {
  if (!st.ink) return;
  const z = st.zones, n = st.w * st.h, known = new Uint8Array(n);
  const ink = mysInk();
  for (let i = 0; i < n; i++) known[i] = st.lab[i] === ink ? 0 : 1;
  if (st.o.inkZone) {
    const dot = Math.round(st.o.inkDotMm2 / (st.plan.s * st.plan.s));
    const keep = mysKeepBig(Uint8Array.from(known, (v) => 1 - v), st.w, st.h, dot);
    for (let i = 0; i < n; i++) if (keep[i]) known[i] = 1;
  }
  mysFill(z.zid, Uint8Array.from(known), st.w, st.h);
  mysFill(st.lab, known, st.w, st.h);
  z.area.fill(0);
  for (let i = 0; i < n; i++) z.area[z.zid[i]]++;
  if (st.o.inkZone) mysPenZones(st);
}

/**
 * Lines that no zone border draws: the centre line of the ink, cut where a border runs within one
 * pixel (the border is drawn in the middle of the line already, a second stroke would double it).
 * @param {Object} st state (ink, zones, w, h, plan, o)
 * @returns {Array<{pts: Float32Array, closed: boolean}>} chains in grid pixels
 */
function mysInkChains(st) {
  if (!st.ink || st.o.inkZone) return [];
  const w = st.w, h = st.h, zid = st.zones.zid, sk = mysSkeleton(st.ink, w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!sk[i]) continue;
      for (let dy = -2; dy <= 2 && sk[i]; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h || zid[yy * w + xx] === zid[i]) continue;
          sk[i] = 0;
          break;
        }
      }
    }
  }
  const minLen = st.o.inkLenMm / st.plan.s;
  return mysSkelChains(sk, w, h).filter((c) => c.pts.length / 2 >= minLen);
}
