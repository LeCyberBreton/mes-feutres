/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Dispatches clicks to ACT and input events to IN.
 */

/** The input handlers that run while typing (the others run when the value is committed). */
const LIVE = new Set(['hq', 'pq', 'nums', 'hex', 'sl', 'note', 'kguess', 'pasizeth', 'pjth']);

/**
 * Sends a click to the handler of its data-act (a click on the dimmed background closes the sheet).
 * @param {Event} e - the DOM event
 */
function onDocClick(e) {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const a = t.dataset.act;
  if (a === 'scrim') { if (e.target === t) { const L = layerOf(t); if (L) closeLayer(L); } return; }
  if (ACT[a]) ACT[a](t, layerOf(t), e);
}
document.addEventListener('click', onDocClick);

/**
 * Sends typing in a [data-in] field to its live handler.
 * @param {Event} e - the DOM event
 */
function onDocInput(e) {
  const t = e.target.closest('[data-in]');
  if (t && LIVE.has(t.dataset.in)) IN[t.dataset.in](t, e);
}
document.addEventListener('input', onDocInput);

/**
 * Sends a committed change of a [data-in] field to its handler.
 * @param {Event} e - the DOM event
 */
function onDocChange(e) {
  const t = e.target.closest('[data-in]');
  if (t && IN[t.dataset.in]) IN[t.dataset.in](t, e);
}
document.addEventListener('change', onDocChange);
