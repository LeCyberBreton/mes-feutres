/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » from the menu: which set to measure.
 */

/**
 * Starts « Mesurer ma gamme » from the menu: the set to measure is asked first, unless there is only one.
 */
function calChoose() {
  const sets = M.prods.flatMap(p => p.sets).filter(s => s.list.length);
  if (sets.length < 2) { if (sets[0]) openLayer('calib', { sid: sets[0].id }); else toast(T('Ajoute d’abord un coffret.')); return; }
  openMenu(sets.map(s => ({ t: s.product.brand + ' · ' + setFull(s), s: calOwn(s) ? T('{0} avec une couleur à toi', calOwn(s)) : '', i: 'palette', fn: () => openLayer('calib', { sid: s.id }) })), T('Quel coffret mesurer ?'));
}
