/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The save status line (« ✓ Enregistré sur ce téléphone », « Non enregistré »…).
 */

/**
 * Text of the current save status.
 * @returns {string}
 */
function statusText() {
  switch (stat.code) {
    case 'load': return T('Chargement…');
    case 'error': return T('Non enregistré') + (stat.msg ? ' (' + T(stat.msg) + ')' : '');
    case 'local': return T('✓ Enregistré sur ce téléphone');
    case 'mem': return T('Aperçu — rien n’est conservé après fermeture');
  }
  return '';
}

/**
 * Sets the save status and redraws the status line.
 * @param {string} code - load | error | local | mem
 * @param {string} [msg] - detail shown after « Non enregistré »
 */
function setStatus(code, msg) { stat = { code, msg: msg || '' }; renderStatus(); }
