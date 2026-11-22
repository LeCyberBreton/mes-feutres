/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== boot ===================== */
function registerSW() {
  //#STANDALONE
  try { if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { /* ignore */ }
  //#END
}
/* the shortcuts of the installed app (long press on its icon) open a page of the app: ?go=cart | out | res | fav | find | search | tour */
function deepLink() {
  let g = '';
  try { g = new URLSearchParams(location.search).get('go') || ''; } catch (e) { g = ''; }
  if (!g) return;
  try { history.replaceState(history.state, '', location.pathname + location.hash); } catch (e) { /* ignore */ }
  if (TOUR.on) return;
  if (g === 'cart') openLayer('cart');
  else if (g === 'out' || g === 'res' || g === 'fav') openLayer('list', { mode: g });
  else if (g === 'find') openLayer('find', {});
  else if (g === 'search') { const q = $('[data-in="hq"]'); if (q) q.focus(); }
  else if (g === 'tour') tourStart(false);
}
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
boot();
