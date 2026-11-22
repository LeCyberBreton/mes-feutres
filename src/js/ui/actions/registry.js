/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The ACT and IN registries and two helpers shared by handlers.
 */

/**
 * Click handlers keyed by data-act. Each is called as handler(t, L, e): t = the clicked element, L =
 * its layer (or null), e = the event.
 */
const ACT = {};

/**
 * Input handlers keyed by data-in. Each is called as handler(t, e): t = the field that changed,
 * e = the event.
 */
const IN = {};

/**
 * Two-step confirmation: the first touch relabels the button, a second touch within four seconds
 * runs the action.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} key - name of the flag kept in L.props
 * @param {Element} btn - the button
 * @param {string} label - text shown while armed
 * @param {Function} fn - the action
 */
function armed(L, key, btn, label, fn) {
  if (L.props[key]) { fn(); return; }
  L.props[key] = true; btn.textContent = label; btn.classList.add('armed');
  setTimeout(() => { L.props[key] = false; if (btn.isConnected) { btn.classList.remove('armed'); btn.textContent = btn.dataset.l0 || btn.textContent; } }, 4000);
}

/**
 * Copies a text to the clipboard and shows a message.
 * @param {string} txt - the text
 * @param {string} [okMsg] - message shown
 * @returns {Promise<boolean>} true when copied
 */
async function copyText(txt, okMsg) {
  try { await navigator.clipboard.writeText(txt); toast(okMsg || T('Copié')); return true; } catch (e) { return false; }
}
