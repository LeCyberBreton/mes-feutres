/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Page layout: orientation, picture box, palette column and working grid size.
 */

/**
 * Place the picture and the palette column on an A4 page.
 * @param {Object} o options (orient, margin, gap, palW, palWLand)
 * @param {number} aspect width / height of the picture
 * @returns {Object} {land, pw, ph, box:{x,y,w,h}, pal:{x,y,w,h}} in mm
 */
function mysLayout(o, aspect) {
  const land = o.orient === 'land' || (o.orient === 'auto' && aspect >= 1.15);
  const pw = land ? 297 : 210;
  const ph = land ? 210 : 297;
  const pal = land ? o.palWLand : o.palW;
  const bw = pw - 2 * o.margin - o.gap - pal;
  const bh = ph - 2 * o.margin;
  const w = Math.min(bw, bh * aspect);
  return {
    land, pw, ph,
    box: { x: o.margin, y: o.margin, w, h: w / aspect },
    pal: { x: pw - o.margin - pal, y: o.margin, w: pal, h: bh },
  };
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
