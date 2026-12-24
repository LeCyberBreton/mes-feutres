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
  const precise = {
    pxPerMm: 8, taubin: 18, maxBins: 1400, fitTol: 0.45, minAreaMm2: 2, minWidthMm: 0.6,
    modePasses: 1, digitMm: 1.6, digitMinMm: 1.1, clearMm: 0.12, chromaW: 40, blurMm: 0.6,
    minGain: 0, lineLight: 1, inkZone: 1, lineHat: 60, lineLenMm: 3, cornerMm: 0.8,
    smoothMm: 0.7, histBits: 6, maxBins: 4000, minSep: 3,
  };
  return {
    fast: { pxPerMm: 2.2, taubin: 10, maxBins: 700, fitTol: 0.5 },
    normal: { pxPerMm: 3, taubin: 16, maxBins: 1000, fitTol: 0.5 },
    fine: { pxPerMm: 4, taubin: 22, maxBins: 1400, fitTol: 0.45 },
    precise,
    ultra: Object.assign({}, precise, {
      pxPerMm: 10, minAreaMm2: 1.2, minWidthMm: 0.45, digitMm: 1.4, digitMinMm: 0.9, clearMm: 0.1,
      fitTol: 0.4, curveMm: 0.25, lineLenMm: 2.5,
    }),
    face: Object.assign({}, precise, {
      lineLight: 0, inkZone: 0, maxMerge: 30, minAreaMm2: 1.2, minWidthMm: 0.45, digitMm: 1.8,
      digitMinMm: 0.9, clearMm: 0.1, fitTol: 0.4, curveMm: 0.25,
    }),
    lead: Object.assign({}, precise, { ink: 1, inkZone: 1, vivid: 1.4, chromaW: 20 }),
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
    orient: 'auto', legOnPage: 30, margin: 5, gap: 3, legW: 30, legH: 5.5, stroke: 0.25,
    digitMm: 2.4, digitMinMm: 0, numStroke: 0.22, clearMm: 0.2, minAreaMm2: 7, slackPx: 1.2,
    blurMm: 0, voteMm: 0, curveMm: 0.3, cornerMm: 0, cornerDeg: 60, cellMm: 0, bilateral: 1,
    smoothMm: 0, histBits: 5, sigma: 30, modePasses: 2, maxMerge: 5, minWidthMm: 1.6,
    chromaW: 0, vivid: 0, ink: 0, inkZone: 0, penNote: '', lineLight: 0, lineMm: 0.8,
    lineHat: 35, lineLenMm: 1.5, paperName: 'Paper', paperNote: '', inkDotMm2: 0.4, inkLo: 0.7,
    sizeTh: 0, inkHi: 0.83, inkFine: 32, inkMinMm2: 0.25, inkLenMm: 1.2, inkSwallowMm2: 0.5,
    inkShare: 0.3,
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

/**
 * Label of the ink in the label map (never a palette index).
 * @returns {number} 255
 */
function mysInk() {
  return 255;
}

/**
 * The stages that the « Visages » mode replaces (folder face/), when its code is there.
 * @param {Object} o options
 * @returns {?Object<string, function(Object)>} stages by name, or null
 */
function mysKit(o) {
  return o.preset === 'face' && typeof mysFaceKit === 'function' ? mysFaceKit() : null;
}

/**
 * How many faces a page has, and the width of the largest one.
 * @param {Object} st state (faces, plan)
 * @returns {number[]} [faces, millimetres]
 */
function mysFaceTold(st) {
  const mm = st.faces.map((f) => 2 * f.r * st.plan.s);
  return [mm.length, Math.round(Math.max(0, ...mm))];
}
