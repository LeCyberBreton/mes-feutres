/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The smoothing by horizontal bands: each pixel of the smoothing only looks at pixels less
 * than mysSmoothReach away, so a band computed with that many extra rows above and below gives its
 * rows exactly as the whole photo would. The bands can then be smoothed side by side (Workers).
 */

/**
 * Detail removal then edge-preserving smoothing of a grid (the smoothing stage).
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} grid photo grid (after the lines)
 * @param {Object} o options
 * @param {number} s millimetres per pixel
 * @returns {Uint8ClampedArray} smoothed RGB
 */
function mysSmoothGrid(grid, o, s) {
  const g = mysDetex(grid, o.blurMm / s, 1.5 / s);
  return mysSmooth(g, o.bilateral, o.sigma, o.smoothMm / s).rgb;
}

/**
 * How far (pixels) the smoothing stage looks: texture test (four box passes of its window and one
 * pixel of slope), blur, then every bilateral step (two steps of k each side).
 * @param {Object} o options
 * @param {number} s millimetres per pixel
 * @returns {number} reach in pixels, with one spare pixel
 */
function mysSmoothReach(o, s) {
  let r = 0;
  if (o.blurMm / s > 0) {
    r = Math.max(4 * Math.max(1, Math.round(1.5 / s)) + 1, Math.ceil((o.blurMm / s) * 2.5));
  }
  const steps = mysSmoothSteps(o.smoothMm / s || 0);
  if (o.bilateral > 0) r += o.bilateral * steps.reduce((a, k) => a + 2 * k, 0);
  return r + 1;
}

/**
 * Cut the rows into n bands.
 * @param {number} h grid height
 * @param {number} n number of bands
 * @param {number} halo extra rows each side
 * @returns {Array<{y0: number, y1: number, a: number, b: number}>} rows kept [y0, y1) and
 *   rows read [a, b)
 */
function mysBands(h, n, halo) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const y0 = Math.round((i * h) / n), y1 = Math.round(((i + 1) * h) / n);
    if (y1 > y0) out.push({ y0, y1, a: Math.max(0, y0 - halo), b: Math.min(h, y1 + halo) });
  }
  return out;
}

/**
 * The rows a band reads.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {{a: number, b: number}} band from mysBands
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} the part (a copy)
 */
function mysBandCut(g, band) {
  return { w: g.w, h: band.b - band.a, rgb: g.rgb.slice(band.a * g.w * 3, band.b * g.w * 3) };
}

/**
 * Put the kept rows of a smoothed band in place.
 * @param {Uint8ClampedArray} out whole smoothed RGB
 * @param {Uint8ClampedArray} part smoothed RGB of the band (rows a to b)
 * @param {{y0: number, y1: number, a: number}} band from mysBands
 * @param {number} w grid width
 */
function mysBandPaste(out, part, band, w) {
  out.set(part.subarray((band.y0 - band.a) * w * 3, (band.y1 - band.a) * w * 3), band.y0 * w * 3);
}

/**
 * How many helper Workers to start for the smoothing: with four processors or more, one less than
 * the processors minus one (the Worker of the calculation smooths a band too), at most three. With
 * fewer, none: tried on two processors, the bands came out slower (the browser then lacks a free
 * processor to compile the code and draw the page).
 * @param {number} cores navigator.hardwareConcurrency (0 or undefined when unknown)
 * @returns {number} number of helpers
 */
function mysHelpers(cores) {
  return (cores || 1) >= 4 ? Math.min(3, cores - 2) : 0;
}

/**
 * How many bands to smooth side by side: the helpers and the Worker of the calculation, only for a
 * grid of a million pixels or more whose smoothing does something (else starting costs more).
 * @param {Object} st state (w, h, o, plan)
 * @param {number} cores navigator.hardwareConcurrency (0 or undefined when unknown)
 * @returns {number} number of bands (1 = all at once)
 */
function mysTeamSize(st, cores) {
  if (st.kit || st.w * st.h < 1e6 || mysSmoothReach(st.o, st.plan.s) <= 1) return 1;
  return Math.max(1, Math.min(1 + mysHelpers(cores), Math.floor(st.h / 64)));
}
