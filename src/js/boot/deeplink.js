/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Opens the page requested by ?go= (shortcuts of the installed app).
 */

/**
 * Opens the page requested by ?go= (the shortcuts of the installed app): cart, out, res, fav, find,
 * search, tour, pro (the home screen).
 */
function deepLink() {
  let g = '';
  try { g = new URLSearchParams(location.search).get('go') || ''; } catch (e) { g = ''; }
  if (!g) return;
  try { history.replaceState(history.state, '', location.pathname + location.hash); } catch (e) { /* ignore */ }
  if (TOUR.on) return;
  if (g === 'cart') openLayer('cart');
  else if (g === 'out' || g === 'res' || g === 'fav') openLayer('list', { mode: g });
  else if (g === 'find') openLayer('find', {});
  else if (g === 'search') { ui.tab = 'col'; renderHome(); const q = $('[data-in="hq"]'); if (q) q.focus(); }
  else if (g === 'tour') tourStart(false);
  else if (g === 'pro') { ui.tab = 'pro'; renderHome(); }
}
