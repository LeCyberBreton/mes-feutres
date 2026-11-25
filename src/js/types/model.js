/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Shape of the model built from the catalogue and the state (products, sets, markers).
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} brand
 * @property {string} name
 * @property {boolean} custom - added by the person (not in the catalogue)
 * @property {string} kind - the kind of marker: "acrylic", "alcohol", "gel" or "other" (see MKINDS)
 * @property {MarkerSet[]} sets
 */

/**
 * @typedef {Object} MarkerSet
 * @property {string} id
 * @property {string} pid - product id
 * @property {string} name
 * @property {string} nums - the numbers as typed ("1-120")
 * @property {string[]} list - the numbers, hidden ones removed
 * @property {string[]} errors - pieces of nums that were not understood
 * @property {number} hidden - how many numbers are hidden
 * @property {Object<string, string>} colors - catalogue colour of each number
 * @property {Set<string>} est - numbers whose catalogue colour is only an estimate
 * @property {string} tag - short label such as "SG"
 * @property {string} type - the type of the set: "std", "glit" (glitter), "metal", "fluo", "pastel" or the id of a type of the person (see types.js)
 * @property {string} src - where the catalogue colours come from
 * @property {boolean} custom - added by the person
 * @property {Product} product
 */

/**
 * What mInfo() returns for one marker.
 * @typedef {Object} Marker
 * @property {string} key - "setId:number"
 * @property {MarkerSet} set
 * @property {string} num - number on the cap
 * @property {number} r - spare ones in reserve
 * @property {number} o - 1 when épuisé
 * @property {number} b - 1 when to buy later
 * @property {boolean} c - on the shopping list: to buy later, or épuisé and not taken off the list
 * @property {number} fav - 1 when favourite
 * @property {string} note
 * @property {string} color - "RRGGBB" or "" when unknown
 * @property {number} [q] - quantity to buy (only in the shopping list)
 */
