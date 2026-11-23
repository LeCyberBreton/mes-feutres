/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Options, quality presets and number sizes of the photo → A4 mystery page.
 * Lengths are millimetres unless a name ends with "Px".
 */

/**
 * Quality presets, merged over the defaults by mysOptions.
 * @returns {Object<string, Object>} preset name → option overrides
 */
function mysPresets() {
  return {
    fast: { pxPerMm: 2.2, taubin: 10, maxBins: 700, fitTol: 0.5 },
    normal: { pxPerMm: 3, taubin: 16, maxBins: 1000, fitTol: 0.5 },
    fine: { pxPerMm: 4, taubin: 22, maxBins: 1400, fitTol: 0.45 },
  };
}

/**
 * Build the option set: defaults, then the preset, then the caller overrides.
 * @param {Object} [over] caller overrides; `preset` picks a preset name
 * @returns {Object} complete options
 */
function mysOptions(over) {
  const base = {
    preset: 'normal', colors: 14, minColors: 10, minSep: 6, rare: 0.75, minGain: 0.0004,
    orient: 'auto', margin: 5, gap: 3, palW: 32, palWLand: 40, stroke: 0.25,
    digitMm: 2.4, numStroke: 0.22, clearMm: 0.2, minAreaMm2: 7, slackPx: 1.2,
    bilateral: 1, sigma: 30, modePasses: 2, maxMerge: 5, minWidthMm: 1.6,
  };
  const name = (over && over.preset) || base.preset;
  return Object.assign(base, mysPresets()[name] || {}, over || {});
}

/**
 * Size of a zone number and the free radius needed around its centre.
 * The digit box is 6 x 10 font units wide/high with a 1 unit gap between digits.
 * @param {Object} o options
 * @param {number} digits number of digits (1 or 2)
 * @returns {{w: number, h: number, r: number}} text box and needed radius, in mm
 */
function mysNeed(o, digits) {
  const u = o.digitMm / 10;
  const w = (digits * 6 + (digits - 1)) * u;
  const h = 10 * u;
  return { w, h, r: Math.hypot(w / 2, h / 2) + o.clearMm };
}
