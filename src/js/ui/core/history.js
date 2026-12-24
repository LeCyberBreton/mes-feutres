/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Android / browser « back » closes the top sheet instead of leaving the app (installed and web builds only).
 */

/** Back-button bookkeeping: one dummy history entry exists while at least one sheet is open. */
let hist = 0, skipPop = 0, histTimer = 0;

/**
 * Adds or removes the dummy history entry according to whether a sheet is open.
 * @param {boolean} [now] - run at once instead of on the next tick
 */
function histSync(now) {
  clearTimeout(histTimer);
  const run = () => {
    if (skipPop) return;                                              /* a « back » of ours is on its way: onPopState() calls again once it has arrived */
    if (layers.length && !hist) { try { history.pushState({ feutres: 1 }, ''); hist = 1; } catch (e) { /* ignore */ } }
    else if (!layers.length && hist) { hist = 0; skipPop++; try { history.back(); } catch (e) { skipPop--; } }
  };
  if (now) run(); else histTimer = setTimeout(run, 0);
}

/** Back button: ends the guided tour, otherwise closes the top sheet. */
function onPopState() {
  if (skipPop > 0) { skipPop--; histSync(true); return; }
  hist = 0;
  if (TOUR.on) { tourStop(true); histSync(true); return; }          /* "back" ends the guided tour */
  if (layers.length) askClose(layers[layers.length - 1], true);
  histSync(true);
}
window.addEventListener('popstate', onPopState);
