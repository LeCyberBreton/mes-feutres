/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The menu opened by a long press on a dot.
 */

/**
 * The menu of a long press on a dot: reserve +1 / −1, épuisé, shopping list, favourite, open the
 * card.
 * @param {Element} t - the dot button
 */
function quickMenu(t) {
  const set = M.smap[t.dataset.set]; if (!set) return;
  const m = mInfo(set, t.dataset.num), items = [], up = Math.min(99, m.r + 1);
  if (m.r < 99) items.push({ t: T('Ajouter 1 en réserve'), s: m.r ? T('En réserve : {0}', m.r) : '', k: 'res', i: 'plus', fn: () => { setStock(m.key, up, 0, m.b); toast(T('Réserve : {0}', up)); } });
  if (m.r > 0) items.push({ t: T('Retirer 1 de la réserve'), k: 'res', i: 'minus', fn: () => { setStock(m.key, m.r - 1, m.o, m.b); toast(T('Réserve : {0}', m.r - 1)); } });
  items.push(m.o ? { t: T('Je l’ai de nouveau'), k: 'res', i: 'check', fn: () => setStock(m.key, m.r, 0, m.b, T('Noté : tu l’as de nouveau')) } : { t: T('Je ne l’ai plus'), k: 'out', i: 'noway', fn: () => setStock(m.key, 0, 1, m.b, T('Marqué comme épuisé')) });
  items.push(m.b ? { t: T('Retirer de la liste de courses'), k: 'buy', i: 'bag', fn: () => setStock(m.key, m.r, m.o, 0, T('Retiré de la liste')) } : { t: T('Acheter plus tard'), k: 'buy', i: 'bag', fn: () => { setStock(m.key, m.r, m.o, 1); toast(T('Ajouté à la liste de courses')); } });
  items.push({ t: m.fav ? T('Retirer des favoris') : T('Ajouter aux favoris'), k: 'fav', i: 'star', fn: () => setFav(m.key, !m.fav) });
  items.push({ t: T('Ouvrir la fiche'), i: 'next', fn: () => openLayer('marker', { sid: set.id, num: m.num }) });
  openMenu(items, set.product.brand + ' ' + m.num);
}
