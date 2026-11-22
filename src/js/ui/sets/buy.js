/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file What to do with a set you do not have when one of its markers is suggested: put it on the shopping list, or say you have it.
 */

/**
 * Opens the menu of a set you do not have: add it to the shopping list (or take it off) or put it back in the collection.
 * @param {MarkerSet} set - a set from goneSets()
 */
function openBuyMenu(set) {
  const on = inWish(set.id), name = setBrand(set);
  openMenu([
    on ? { t: T('Retirer de la liste de courses'), i: 'x', fn: () => changeU({ k: { w: { [set.id]: 0 } } }, T('Coffret retiré de la liste : {0}', name)) }
      : { t: T('Ajouter à la liste de courses'), i: 'bag', fn: () => changeU({ k: { w: { [set.id]: 1 } } }, T('Coffret ajouté à la liste : {0}', name)) },
    { t: T('Je l’ai : le remettre dans ma collection'), i: 'plus', fn: () => changeU(restorePatch(set), T('Coffret remis : {0}', name)) }
  ], set.product.brand + ' · ' + set.product.name + ' · ' + setFull(set));
}
