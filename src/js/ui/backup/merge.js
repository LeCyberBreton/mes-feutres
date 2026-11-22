/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Applying a merge from the backup sheet.
 */

/**
 * Applies a merge of the backup into the data (with undo) and closes the sheet.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} which - "keep" (only what is missing) or "all" (the backup wins)
 * @param {string} msg - message with the undo button
 */
function bkMerge(L, which, msg) {
  if (!L.props.bk) return;
  if (mode === 'load' || (mode === 'db' && !ready)) { toast(T('Patiente, chargement en cours…')); return; }
  const patch = mergePlan(S, L.props.bk)[which];
  if (!Object.keys(patch).length) { toast(T('Rien à fusionner')); return; }
  changeU(patch, msg); closeLayer(L);
}
