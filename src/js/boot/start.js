/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file boot(): theme, first render, then the data of this device. Called last.
 */

/** Applies the theme and the display, draws the first screen, then loads the data of this device. */
function boot() {
  applyTheme(); applySize();
  try { const mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', () => { if (getTheme() === 'auto') applyTheme(); }); } catch (e) { /* old browser */ }
  $('#app').innerHTML = SKELETON();
  renderAll(); renderStatus();
  startLocal(); registerSW(); deepLink();
}

/* Starts the application once every file above has been defined. */
boot();
