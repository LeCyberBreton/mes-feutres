/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Classes created on demand for a value known only at run time (percentage, stacking level).
 */

/**
 * Returns the class that applies some declarations, creating it the first time the name is asked for.
 * @param {string} name - class name, unique for those declarations (letters, digits, - and _)
 * @param {string} decl - declarations, e.g. "z-index:22"
 * @returns {string} the class name
 */
function dynClass(name, decl) {
  if (!DYN.names.has(name)) { dynAdd('.' + name, decl); DYN.names.add(name); }
  return name;
}

/**
 * Class that sets one property to a percentage (four decimals at most).
 * @param {string} tag - short prefix, one per property: w width · h height · l left · t top
 * @param {string} prop - CSS property name
 * @param {number} v - the percentage
 * @returns {string} the class name
 */
function dynPct(tag, prop, v) {
  const n = Math.round(v * 10000) / 10000;
  return dynClass('p' + tag + String(n).replace('-', 'm').replace('.', '_'), prop + ':' + n + '%');
}

/**
 * Class that sets the stacking level of a sheet.
 * @param {number} z - z-index
 * @returns {string} the class name
 */
function dynZ(z) { return dynClass('z' + z, 'z-index:' + z); }
