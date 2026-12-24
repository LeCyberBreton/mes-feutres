/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The toast message with its optional « Annuler » button.
 */

/** How long a message stays, in milliseconds: the time to read it, and to decide when it offers « Annuler ». */
const TOAST_READ = 5000, TOAST_UNDO = 12000;

/** Timer that hides the toast. */
let toastTimer = null;

/**
 * Shows a message at the bottom of the screen, with an optional « Annuler » button.
 * @param {string} msg - the message
 * @param {Function} [undo] - called when the button is touched
 */
function toast(msg, undo) {
  const el = $('#toast'); el.textContent = '';
  const sp = document.createElement('span'); sp.textContent = msg; el.appendChild(sp);
  if (undo) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tundo'; b.textContent = T('Annuler');
    b.addEventListener('click', () => { clearTimeout(toastTimer); el.classList.remove('on', 'act'); undo(); });
    el.appendChild(b);
  }
  el.classList.toggle('act', !!undo); el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on', 'act'), undo ? TOAST_UNDO : TOAST_READ);
}
