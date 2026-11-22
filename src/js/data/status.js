/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The save status line (« Enregistrement… », « Hors connexion »…).
 */

/**
 * Text of the current save status.
 * @returns {string}
 */
function statusText() {
  switch (stat.code) {
    case 'load': return T('Chargement…');
    case 'saved': return T('✓ Enregistré dans ton compte');
    case 'saving': return T('Enregistrement…');
    case 'wait': return T('Hors connexion — modifications gardées, nouvel essai…');
    case 'slow': return T('Synchronisation lente — tes modifications sont gardées');
    case 'error': return T('Non enregistré') + (stat.msg ? ' (' + T(stat.msg) + ')' : '');
    case 'local': return STANDALONE ? T('✓ Enregistré sur ce téléphone') : T('Mode local — gardé sur cet appareil seulement');
    case 'mem': return T('Aperçu — rien n’est conservé après fermeture');
    case 'dead': return T('Synchronisation interrompue — recharge la page');
  }
  return '';
}

/**
 * Sets the save status and redraws the status line.
 * @param {string} code - load | saved | saving | wait | slow | error | local | mem | dead
 * @param {string} [msg] - detail shown after « Non enregistré »
 */
function setStatus(code, msg) { stat = { code, msg: msg || '' }; renderStatus(); }
