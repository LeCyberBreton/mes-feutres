/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file change() / changeU(): the only ways the state is modified (with or without an « Annuler » message).
 */

/**
 * Applies a patch to the state, queues it for saving and redraws.
 * @param {Patch} patch - the patch
 */
function change(patch) {
  applyPatch(S, patch);
  applyPatch(pending, patch);
  schedule(450);
  if (stat.code !== 'load' && stat.code !== 'slow') setStatus(mode === 'local' ? (storageOK ? 'local' : 'mem') : 'saving');
  renderAll();
}

/**
 * change() plus a message with an « Annuler » button that applies the inverse patch.
 * @param {Patch} patch - the patch
 * @param {string} msg - the message
 */
function changeU(patch, msg) {
  const inv = inversePatch(patch, S);
  change(patch);
  toast(msg, () => { change(inv); toast(T('Annulé')); });
}

/**
 * Plans the next save.
 * @param {number} ms - delay in milliseconds
 */
function schedule(ms) { clearTimeout(timer); timer = setTimeout(flush, ms); }
