/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Small predicates and the path writer used when comparing a backup with the current data.
 */

/** The parts of a state a backup can bring over (flags like « welcome shown » stay local). */
const MG_KEYS = ['s', 'c', 'e', 'p', 'j', 'k', 'm', 't', 'u'];          /* the parts of a state a backup can bring over (flags like "welcome shown" stay local) */

/**
 * True for a value that carries nothing (null, "", 0, false, an array of empty values).
 * @param {*} v - the value
 * @returns {boolean}
 */
const mgEmpty = v => v == null || v === '' || v === 0 || v === false || (Array.isArray(v) && v.every(x => !x));

/**
 * True when two values are equal once compared as JSON (undefined counts as null).
 * @param {*} a - first value
 * @param {*} b - second value
 * @returns {boolean}
 */
const mgSame = (a, b) => JSON.stringify(a == null ? null : a) === JSON.stringify(b == null ? null : b);

/**
 * A stock entry as [reserve, out, buyLater] whatever its stored shape.
 * @param {*} v - stored value
 * @returns {number[]}
 */
const mgStock = v => Array.isArray(v) ? [v[0] | 0, v[1] ? 1 : 0, v[2] ? 1 : 0] : [0, 0, 0];

/**
 * Writes a clone of a value at a path of an object, creating the objects on the way.
 * @param {Object} o - target (modified)
 * @param {string[]} path - keys from the root
 * @param {*} v - the value
 */
function mgPut(o, path, v) {
  let t = o;
  for (let i = 0; i < path.length - 1; i++) { if (!isObj(t[path[i]])) t[path[i]] = {}; t = t[path[i]]; }
  t[path[path.length - 1]] = clone(v);
}
