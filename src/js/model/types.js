/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The types of set (standard, glitter, metallic…): what a set is made of, apart from its kind of marker.
 */

/** The types every device knows, in the order they are offered; the person can add others (S.t). */
const MTYPES = ['std', 'glit', 'metal', 'fluo', 'pastel'];

/** The type that is kept apart from the others in a coloring: glitter markers are never proposed by themselves. */
const TYPE_GLIT = 'glit';

/**
 * The types of set the person added and did not delete.
 * @returns {string[]} their ids
 */
const customTypes = () => Object.keys(S.t || {}).filter(k => isObj(S.t[k]) && !S.t[k].z && typeof S.t[k].n === 'string' && S.t[k].n.trim());

/**
 * Every type that can be given to a set: the standard ones, then the person's own.
 * @returns {string[]} ids
 */
const typeIds = () => MTYPES.concat(customTypes());

/**
 * The name of a type of set, as it is offered to choose from.
 * @param {string} id - a type id
 * @returns {string} "" for an unknown one
 */
function typeName(id) {
  const std = { std: T('Standard'), glit: T('Pailleté'), metal: T('Métallisé'), fluo: T('Fluo'), pastel: T('Pastel') };
  return std[id] || (customTypes().includes(id) ? S.t[id].n.trim().slice(0, 30) : '');
}

/**
 * The types as the choices of a form.
 * @returns {Array<Array<string>>} [[id, name], …]
 */
const typeOptions = () => typeIds().map(id => [id, typeName(id)]);

/**
 * The type of a set: the one the person chose, else the one of the catalogue, else standard.
 * @param {string} chosen - the person's choice (field t of the set), may be empty
 * @param {string} [dflt] - the type in the catalogue
 * @returns {string} a type id
 */
const setTypeOf = (chosen, dflt) => typeIds().includes(chosen) ? chosen : typeIds().includes(dflt) ? dflt : 'std';

/**
 * Whether a marker comes from a glitter set.
 * @param {Marker} m - the marker (see mInfo)
 * @returns {boolean}
 */
const isGlit = m => !!(m && m.set && m.set.type === TYPE_GLIT);

/**
 * How many markers with a known colour have each type, as {type: count}.
 * @returns {Object<string, number>}
 */
function typeCounts() {
  const o = {};
  for (const e of colIndex()) o[e.m.set.type] = (o[e.m.set.type] || 0) + 1;
  return o;
}
