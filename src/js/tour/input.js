/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Clicks and keyboard while the tour is open.
 */

/**
 * Clicks on the card: next, previous, skip, or a display (first step).
 * @param {Event} e - the DOM event
 */
function tourClick(e) {
  e.stopPropagation();
  const b = e.target.closest && e.target.closest('[data-t]');
  if (!b || !TOUR.on) return;
  const a = b.dataset.t;
  if (a === 'next') tourNext();
  else if (a === 'prev') tourPrev();
  else if (a === 'skip') tourStop();
  else { setSize(a); tourSizes(TOUR.card, true); tourPlace(); $(`[data-t="${a}"]`, TOUR.card).focus(); }
}

/** Next step, or the end. */
const tourNext = () => { if (TOUR.i >= TOUR.steps.length - 1) tourStop(); else tourShow(TOUR.i + 1, 1); };

/** Previous step. */
const tourPrev = () => { if (TOUR.i > 0) tourShow(TOUR.i - 1, -1); };

/**
 * While the tour is open the keyboard belongs to it: Escape skips, ← → move, Tab stays inside the
 * card.
 * @param {Event} e - the DOM event
 */
function tourKey(e) {
  if (!TOUR.on) return;
  e.stopImmediatePropagation();
  if (e.key === 'Escape') { e.preventDefault(); tourStop(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); tourNext(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); tourPrev(); }
  else if (e.key === 'Tab') {
    const f = $$('button', TOUR.card).filter(b => !b.hidden), i = f.indexOf(document.activeElement);
    if (!f.length) { e.preventDefault(); return; }
    e.preventDefault();
    f[e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i < 0 || i >= f.length - 1 ? 0 : i + 1)].focus();
  }
}
