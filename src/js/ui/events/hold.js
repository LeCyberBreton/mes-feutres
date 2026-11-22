/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The − / + buttons repeat while held.
 */

/** Timers of a − / + button held down: start delay and repeat. */
let holdT = 0, holdI = 0;

/** Stops the repeat of a held − / + button. */
const holdStop = () => { clearTimeout(holdT); clearInterval(holdI); holdT = holdI = 0; };

/**
 * One step of a − / + button of the editor (data-hold="h:-1").
 * @param {Element} t - the button
 */
const holdStep = t => { const L = layerOf(t); if (L) { const [k, d] = t.dataset.hold.split(':'); edStep(L, k, +d); } };

/**
 * Pointer down on a − / + button: one step, then repeat while held.
 * @param {Event} e - the DOM event
 */
function onHoldStart(e) {
  const t = e.target.closest && e.target.closest('[data-hold]'); if (!t) return;
  holdStop(); holdStep(t);
  holdT = setTimeout(() => { holdI = setInterval(() => holdStep(t), 70); }, 380);
}
document.addEventListener('pointerdown', onHoldStart);

/* Releasing or cancelling a press stops the repeat of a − / + button. */
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, holdStop, true));

/**
 * The pointer leaves a − / + button: stops the repeat.
 * @param {Event} e - the DOM event
 */
function onHoldLeave(e) { if (e.target.closest && e.target.closest('[data-hold]')) holdStop(); }
document.addEventListener('pointerleave', onHoldLeave, true);

/**
 * Blocks the context menu on a − / + button.
 * @param {Event} e - the DOM event
 */
function onHoldContextMenu(e) { if (e.target.closest && e.target.closest('[data-hold]')) e.preventDefault(); }
document.addEventListener('contextmenu', onHoldContextMenu);

/**
 * A keyboard « click » (no pointer) on a − / + button makes one step.
 * @param {Event} e - the DOM event
 */
function onHoldKeyClick(e) { const t = e.target.closest && e.target.closest('[data-hold]'); if (t && e.detail === 0) holdStep(t); }
document.addEventListener('click', onHoldKeyClick);
