/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The patch engine: normalise a state, apply a patch, compute the patch that undoes another.
 */

/**
 * Gives a state its version and its eight sections (a missing one becomes an empty object).
 * @param {Object} o - the state, modified in place
 * @returns {State}
 */
function norm(o) {
  o = isObj(o) ? o : {};
  o.v = 1;
  for (const k of ['s', 'c', 'e', 'p', 'f', 'j', 'k', 'm', 't', 'u']) if (!isObj(o[k])) o[k] = {};
  return o;
}

/**
 * Merges a patch into an object, in place: objects are merged, other values replace, undefined is
 * ignored.
 * @param {Object} t - target (modified)
 * @param {Patch} p - the patch
 * @returns {Object} the target
 */
function applyPatch(t, p) {
  for (const k in p) {
    const v = p[k];
    if (v === undefined || unsafeKey(k)) continue;
    if (isObj(v)) { if (!isObj(t[k])) t[k] = {}; applyPatch(t[k], v); }
    else t[k] = clone(v);
  }
  return t;
}

/**
 * The patch that puts back what a patch is about to overwrite (read from the current state): lets
 * any change be undone.
 * @param {Patch} p - the patch about to be applied
 * @param {Object} cur - the current state, or the matching part of it
 * @returns {Patch}
 */
function inversePatch(p, cur) {
  const out = {};
  for (const k in p) {
    const v = p[k]; if (v === undefined || unsafeKey(k)) continue;
    const o = isObj(cur) ? cur[k] : undefined;
    if (isObj(v)) out[k] = inversePatch(v, o);
    else if (o !== undefined) out[k] = clone(o);
    else out[k] = Array.isArray(v) ? (v.length && v.every(x => typeof x === 'number') ? v.map(() => 0) : []) : typeof v === 'string' ? '' : 0;
  }
  return out;
}
