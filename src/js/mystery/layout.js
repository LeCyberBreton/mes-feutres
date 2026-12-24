/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Page layout: orientation, picture box, legend block and working grid size.
 */

/**
 * Size of the legend block for k cells of legW x legH mm: a column on the right (as many rows
 * as the height allows, then more columns) or a band at the bottom (as many columns as the width
 * allows).
 * @param {number} k number of rows (colours, plus the note of the lead colour)
 * @param {number} W usable width (mm)
 * @param {number} H usable height (mm)
 * @param {boolean} side true for the right column, false for the bottom band
 * @param {Object} o options (legW, legH)
 * @returns {{w: number, h: number, cols: number, rows: number}} block size and grid
 */
function mysLegBox(k, W, H, side, o) {
  if (side) {
    const rows = Math.max(1, Math.min(k, Math.floor(H / o.legH))), cols = Math.ceil(k / rows);
    return { w: cols * o.legW, h: rows * o.legH, cols, rows };
  }
  const cols = Math.max(1, Math.min(k, Math.floor(W / o.legW))), rows = Math.ceil(k / cols);
  return { w: cols * o.legW, h: rows * o.legH, cols, rows };
}

/**
 * Page layout: orientation (both are tried with orient "auto") and legend place (right column
 * or bottom band), whichever gives the largest picture; the legend sits next to the picture.
 * @param {Object} o options (orient, margin, gap, legW, legH, colors, ink)
 * @param {number} aspect width / height of the photo
 * @returns {Object} {land, pw, ph, box: {x, y, w, h}, pal: {x, y, w, h, cols, rows, side}}
 */
function mysLayout(o, aspect) {
  const k = o.colors + (o.ink ? 2 : 0) + (o.lineLight || o.preset === 'face' ? 2 : 0);
  const m = o.margin, outs = [];
  if (o.colors > o.legOnPage) return mysLayout2(o, aspect, k);
  const lands = o.orient === 'land' ? [true] : o.orient === 'port' ? [false] : [false, true];
  for (const land of lands) {
    const pw = land ? 297 : 210, ph = land ? 210 : 297, W = pw - 2 * m, H = ph - 2 * m;
    for (const side of [true, false]) {
      const g = mysLegBox(k, W, H, side, o);
      const bw = side ? W - o.gap - g.w : W, bh = side ? H : H - o.gap - g.h;
      const w = Math.max(10, Math.min(bw, bh * aspect)), h = w / aspect;
      const pal = side ? { x: m + w + o.gap, y: m } : { x: m, y: m + h + o.gap };
      outs.push({ land, pw, ph, box: { x: m, y: m, w, h }, pal: Object.assign(pal, g, { side }) });
    }
  }
  return outs.reduce((a, b) => (b.box.w * b.box.h > a.box.w * a.box.h + 1e-6 ? b : a));
}

/**
 * Page layout when the legend has its own page (many colours): the picture takes the whole usable
 * area of page 1, the legend fills page 2 in balanced columns, from the top left.
 * @param {Object} o options (orient, margin, legH)
 * @param {number} aspect width / height of the photo
 * @param {number} k number of legend cells
 * @returns {Object} as mysLayout, with pal.page2 true
 */
function mysLayout2(o, aspect, k) {
  const m = o.margin;
  const lands = o.orient === 'land' ? [true] : o.orient === 'port' ? [false] : [false, true];
  const outs = lands.map(land => {
    const pw = land ? 297 : 210, ph = land ? 210 : 297, W = pw - 2 * m, H = ph - 2 * m;
    const w = Math.max(10, Math.min(W, H * aspect));
    const cols = Math.ceil(k / Math.max(1, Math.floor(H / o.legH))), rows = Math.ceil(k / cols);
    const pal = { x: m, y: m, w: cols * o.legW, h: rows * o.legH, cols, rows, side: false };
    pal.page2 = true;
    return { land, pw, ph, box: { x: m, y: m, w, h: w / aspect }, pal };
  });
  return outs.reduce((a, b) => (b.box.w * b.box.h > a.box.w * a.box.h + 1e-6 ? b : a));
}

/**
 * Plan the working grid. With `g` the real grid is trusted (its size wins).
 * @param {Object} o options
 * @param {number} w source width in pixels
 * @param {number} h source height in pixels
 * @param {{w: number, h: number}} [g] grid already built
 * @returns {Object} {lay, gw, gh, s (mm per grid pixel), minArea, swallow (grid pixels)}
 */
function mysPlan(o, w, h, g) {
  const lay = mysLayout(o, w / h);
  const gw = g ? g.w : Math.max(16, Math.round(lay.box.w * o.pxPerMm));
  const gh = g ? g.h : Math.max(16, Math.round((gw * h) / w));
  const s = lay.box.w / gw;
  lay.box.h = gh * s;
  return { lay, gw, gh, s, minArea: o.minAreaMm2 / (s * s), swallow: o.inkSwallowMm2 / (s * s) };
}

/**
 * Free radius (grid pixels) a zone needs to hold its number, with a smoothing allowance.
 * @param {Object} plan result of mysPlan
 * @param {Object} o options
 * @param {number} digits number of digits of the zone number
 * @returns {number} radius in grid pixels
 */
function mysNeedPx(plan, o, digits) {
  return mysNeed(o, digits).r / plan.s + o.slackPx;
}
