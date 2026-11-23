/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Keyboard: Escape, « / » to search, arrows, Enter in the hex field and in the sum of the solution.
 */

/**
 * Keyboard: Escape closes the top sheet, « / » focuses the search, ← → change marker, Enter
 * validates the hex field and the sum that opens the solution of a page.
 * @param {Event} e - the DOM event
 */
function onKeyDown(e) {
  if (e.key === 'Escape' && layers.length) closeLayer(layers[layers.length - 1]);
  if (!e.ctrlKey && !e.metaKey && !e.altKey && !(e.target && e.target.matches && e.target.matches('input, textarea, select, [contenteditable]'))) {      /* keys for a computer keyboard */
    const top = layers[layers.length - 1];
    if (e.key === '/' && (!top || top.kind === 'product')) { const q = top ? $('[data-in="pq"]', top.el) : $('[data-in="hq"]'); if (q) { e.preventDefault(); q.focus(); } }
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && top && top.kind === 'marker') { const b = $('[data-act="mnav"][data-d="' + (e.key === 'ArrowLeft' ? -1 : 1) + '"]', top.el); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-in="hex"]')) { const L = layerOf(e.target); if (L) { e.preventDefault(); e.target.blur(); (L.kind === 'qc' ? ACT.qok : ACT.csave)(e.target, L); } }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-in="pasolin"]')) { const L = layerOf(e.target); if (L) { e.preventDefault(); ACT.pasolok(e.target, L); } }
}
document.addEventListener('keydown', onKeyDown);
