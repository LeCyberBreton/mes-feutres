/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The sets to buy: catalogue sets that are not in the collection and that the person put on the shopping list.
 */

/**
 * Whether a set is on the list of sets to buy.
 * @param {string} sid - set id
 * @returns {boolean}
 */
const inWish = sid => !!(S.k && S.k.w && S.k.w[sid]);

/**
 * The sets on the shopping list, in catalogue order: sets of the catalogue that are not in the collection (a set that came back, or a
 * custom set, no longer counts).
 * @returns {MarkerSet[]} sets from goneSets()
 */
const wishSets = () => goneSets().filter(s => !s.custom && inWish(s.id));
