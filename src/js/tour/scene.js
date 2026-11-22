/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Puts the app in the state a step needs (home, product, marker).
 */

/** Closes every sheet. */
function tourCloseAll() { for (const L of layers.slice().reverse()) closeLayer(L); }

/**
 * Puts the app in the state a step needs.
 * @param {string} sc - home | product | marker
 * @returns {boolean} true when a sheet was opened or closed (the step then waits for the animation)
 */
function tourScene(sc) {
  const n = layers.length, k = n ? layers[n - 1].kind : '';
  if (sc === 'home') { if (!n) return false; tourCloseAll(); return true; }
  if (sc === 'product') {
    if (n === 1 && k === 'product') return false;
    if (n === 2 && layers[0].kind === 'product') { closeLayer(layers[1]); return true; }
    tourCloseAll(); openProduct(TOUR.pid); return true;
  }
  if (sc === 'marker') {
    if (k === 'marker') return false;
    if (!(n && layers[0].kind === 'product')) { tourCloseAll(); openProduct(TOUR.pid); }
    const d = tourDot();
    if (d) openLayer('marker', { sid: d.dataset.set, num: d.dataset.num });
    return true;
  }
  return false;
}

/**
 * True when an element is on the page and has a size.
 * @param {Element} el - the element
 * @returns {boolean}
 */
const tourVisible = el => !!(el && el.isConnected && el.getBoundingClientRect().width > 0);
