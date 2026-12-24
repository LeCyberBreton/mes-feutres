/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 8 of the photo reader: reading order (rows from top to bottom, left to right in each row).
 */

/**
 * Median swatch radius: the working size of a swatch.
 * @param {ScanSwatch[]} sw - swatches
 * @param {number} W - working width, used when there are no swatches
 * @returns {number}
 */
function detRadius(sw, W) { return sw.length ? sw.map(a => a.rr).sort((a, b) => a - b)[sw.length >> 1] : 0.014 * W; }

/**
 * Estimates the tilt of the rows from the nearest right-hand neighbour of each swatch, groups the swatches
 * into rows along that tilt and sorts each row from left to right. The array is reordered in place.
 * @param {ScanSwatch[]} sw - swatches (changed: reordered, with u and v added)
 * @returns {ScanSwatch[]} the same array
 */
function detReadingOrder(sw) {
  if (sw.length < 2) return sw;
  const ang = [], msz = sw.map(a => a.rr).sort((a, b) => a - b)[sw.length >> 1];
  for (const a of sw) {
    let nn = null, nd = 1e9;
    for (const b of sw) { const dx = b.cx - a.cx, dy = b.cy - a.cy; if (dx > msz * 0.8 && Math.abs(dy) < dx * 0.5 && dx < msz * 6 && dx < nd) { nd = dx; nn = b; } }
    if (nn) ang.push(Math.atan2(nn.cy - a.cy, nn.cx - a.cx));
  }
  let th = ang.length ? ang.sort((a, b) => a - b)[ang.length >> 1] : 0;
  if (Math.abs(th) > 0.35) th = 0;
  const co = Math.cos(th), si = Math.sin(th);
  sw.forEach(a => { a.u = a.cx * co + a.cy * si; a.v = -a.cx * si + a.cy * co; });
  sw.sort((a, b) => a.v - b.v);
  const rows = []; let cur = [sw[0]], mv = sw[0].v;
  for (let i = 1; i < sw.length; i++) {
    if (sw[i].v - mv < msz * 1.1) { cur.push(sw[i]); mv = (mv * (cur.length - 1) + sw[i].v) / cur.length; } else { rows.push(cur); cur = [sw[i]]; mv = sw[i].v; }
  }
  rows.push(cur);
  sw.length = 0; rows.forEach(r => { r.sort((a, b) => a.u - b.u); r.forEach(a => sw.push(a)); });
  return sw;
}
