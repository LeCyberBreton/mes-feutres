/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Finds the steps of the tours. The public site does not hold their texts in its page: they come with
 * visite.js, loaded the first time a tour starts (and kept by the service worker for offline use).
 */

/** Address of the file of the tours on the public site; "" when they are inside the page. */
const TOUR_URL = /*TOURURL*/''/*END*/;

/**
 * The function that gives the steps of a tour, or null while visite.js is not there yet.
 * @returns {?function(string=): Array<Object>}
 */
function tourBook() {
  if (typeof tourSteps === 'function') return tourSteps;
  return window.__TOUR ? window.__TOUR({ T, M, $, $$, tourQ, tourTop, tourDot, pjAll }) : null;
}

/**
 * Loads the tours, then starts the one that was asked for.
 * @param {boolean} auto - true when it started by itself: it then gives way to a person who already opened something
 * @param {string} [theme] - the tour on one theme
 * @returns {Promise<void>}
 */
const tourFetch = (auto, theme) => loadOnce(TOUR_URL).then(() => {
  if (!window.__TOUR) { if (!auto) toast(T('La visite demande une connexion la première fois.')); return; }
  if (!auto || !(layers.length || ui.hq)) tourStart(auto, theme);
});
