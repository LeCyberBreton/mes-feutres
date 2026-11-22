/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file boot(): theme, first render, then local or Claude storage. Called last.
 */

/** Applies the theme, draws the first screen, then starts local or Claude storage. */
function boot() {
  applyTheme();
  try { const mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', () => { if (getTheme() === 'auto') applyTheme(); }); } catch (e) { /* old browser */ }
  $('#app').innerHTML = SKELETON();
  renderAll(); renderStatus();
  const c = window.claude;
  if (STANDALONE || !c || typeof c.use !== 'function') { startLocal(); registerSW(); deepLink(); return; }
  Promise.resolve(c.use('downloads')).then(d => { DL = d || null; }).catch(() => { });
  Promise.resolve(c.use('db')).then(d => { if (d) startDb(d); else startLocal(); }).catch(() => startLocal());
}

/* Starts the application once every file above has been defined. */
boot();
