/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The reminder to make a backup (local mode only).
 */

/**
 * The reminder to make a backup (local mode, enough data, last backup old).
 * @returns {string}
 */
function bkBannerHTML() {
  if (mode !== 'local' || !ready) return '';
  const n = Object.keys(S.s).length + Object.keys(S.c).length + Object.keys(S.e).length + Object.keys(S.m).length, last = lastBackup();
  const days = last ? Math.floor((Date.now() - last) / 864e5) : 999;
  if (n < (last ? 8 : 15) || days < 30) return '';
  return `<div class="note"><div><b>${T('Pense à sauvegarder')}</b><br><span>${last ? T('Dernière sauvegarde il y a {0}.', plural(days, T('jour'), T('jours'))) : T('Aucune sauvegarde pour l’instant.')} ${T('Tes données sont sur ce téléphone seulement.')}</span></div><button class="btn sm" data-act="bkopen">${T('Sauvegarder')}</button></div>`;
}
