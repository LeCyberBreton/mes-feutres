/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Backup text, last backup date and its wording.
 */

/**
 * The whole state as a JSON backup text.
 * @returns {string}
 */
function backupText() {
  return JSON.stringify({ app: 'feutres', v: 1, at: new Date().toISOString(), state: S }, null, 1);
}

/**
 * When the last backup was made (ms since 1970), 0 if never.
 * @returns {number}
 */
const lastBackup = () => +lsGet('feutres-bk') || 0;

/**
 * The last backup date in words, or « jamais sauvegardé ».
 * @returns {string}
 */
function lastBackupText() {
  const l = lastBackup();
  return l ? T('dernière sauvegarde le {0}', new Date(l).toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' })) : T('jamais sauvegardé');
}
