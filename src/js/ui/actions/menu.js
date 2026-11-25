/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handler of the main menu (⋯).
 */

Object.assign(ACT, {
  /** Opens the main menu (⋯ on the home screen). */
  hmenu() {
    const t = totals(), it = [];
    it.push({ t: T('Notice d’utilisation'), i: 'book', fn: () => openLayer('help') });
    it.push({ t: T('Visite guidée'), s: T('Une minute pour découvrir l’appli'), k: 'buy', i: 'compass', fn: () => tourStart(false) });
    it.push({ t: T('Photo d’un nuancier : trouver les feutres'), k: 'find', i: 'camera', fn: () => pjPick() });
    it.push({ t: T('Trouver par couleur'), k: 'find', i: 'palette', fn: () => openLayer('find', {}) });
    it.push({ t: T('Équivalences entre gammes'), s: T('Le feutre le plus proche dans chaque gamme'), k: 'find', i: 'swap', fn: () => openLayer('find', { view: 'range' }) });
    it.push({ t: T('Mesurer ma gamme'), s: T('La vraie couleur de l’encre, sur une photo'), k: 'find', i: 'camera', fn: calChoose });
    if (t.fav) it.push({ t: T('Mes favoris'), s: plural(t.fav, T('feutre'), T('feutres')), k: 'fav', i: 'star', fn: () => openLayer('list', { mode: 'fav' }) });
    if (t.note) it.push({ t: T('Feutres avec une note'), s: plural(t.note, T('note'), T('notes')), i: 'edit', fn: () => openLayer('list', { mode: 'note' }) });
    it.push({ t: T('Ajouter un coffret ou un produit'), i: 'plus', fn: () => openNewSet(null, (pid, sid) => openProduct(pid, sid)) });
    if (goneSets().length) it.push({ t: T('Coffrets supprimés'), s: plural(goneSets().length, T('coffret'), T('coffrets')), i: 'trash', fn: () => openLayer('gone') });
    it.push({ t: T('Fournisseurs'), s: T('Où tu achètes, avec prix et liens'), i: 'bag', fn: supOpen });
    it.push({ t: T('Exporter le nuancier (PDF, CSV)'), i: 'down', fn: () => openLayer('export', {}) });
    it.push({ t: T('Sauvegarde et restauration'), i: 'save', fn: () => openLayer('backup') });
    it.push({ t: T('Thème : néon ou clair'), i: 'moon', fn: () => openThemeMenu() });
    it.push({ t: 'Langue · Language', i: 'globe', fn: () => openLangMenu() });
    it.push({ t: T('À propos et licence'), i: 'info', fn: () => openLayer('about') });
    openMenu(it);
  }
});
