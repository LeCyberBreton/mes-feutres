/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Keep the first two stages (lines and smoothing) of a calculation for the next one: they
 * depend only on the photo, its grid and the options below, not on the markers nor on the number
 * of colours.
 */

/**
 * Options read only from the palette stage on: changing them keeps the lines and the smoothing.
 * @returns {string[]} option names
 */
function mysLate() {
  return ['colors', 'minColors', 'minSep', 'rare', 'minGain'];
}

/**
 * The stages that can be kept, in order.
 * @returns {string[]} stage names
 */
function mysEarly() {
  return ['ink', 'smooth'];
}

/**
 * What the first two stages depend on, as a text: equal texts give the same lines and smoothing.
 * @param {Object} o options (mysOptions)
 * @param {{gw: number, gh: number, s: number}} plan grid size and millimetres per pixel (mysPlan)
 * @param {string|number} photo name of the photo, changed whenever the photo changes
 * @returns {string} the key
 */
function mysEarlyKey(o, plan, photo) {
  const rest = Object.assign({}, o);
  for (const k of mysLate()) delete rest[k];
  return JSON.stringify([photo, plan.gw, plan.gh, plan.s, rest]);
}

/**
 * The results of the first two stages, to keep (not copied: later stages never write in them).
 * @param {Object} st state after the smoothing
 * @param {string} key mysEarlyKey of the calculation
 * @returns {Object} kept results
 */
function mysKeepEarly(st, key) {
  return { key, grid: st.grid, ink: st.ink, light: st.light, rgb: st.rgb, part: st.part,
    faces: st.faces };
}

/**
 * Put kept results back into a new state.
 * @param {Object} st state from mysStart
 * @param {Object|null} kept from mysKeepEarly
 * @param {string} key mysEarlyKey of the new calculation
 * @returns {boolean} true when they were used: the stages mysEarly() are then done
 */
function mysReuseEarly(st, kept, key) {
  if (!kept || kept.key !== key) return false;
  Object.assign(st, kept, { key: undefined, src: undefined });
  return true;
}
