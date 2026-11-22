/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Watching the service worker: a new version has taken over while the page is still the old one.
 */

//#STANDALONE
/**
 * The build number this page was made with (the tag meta « build »), or an empty text in a page that has none.
 * @returns {string}
 */
function pageBuild() {
  const m = document.querySelector('meta[name="build"]');
  return m ? m.getAttribute('content') || '' : '';
}

/**
 * Offers a reload when the service worker that takes over carries another build than this page: the
 * worker tells the build it was made with each time it becomes active.
 */
function listenForUpdate() {
  navigator.serviceWorker.addEventListener('message', e => {
    const b = e.data && e.data.build, mine = pageBuild();
    if (b && mine && b !== mine) showUpdate();
  });
}

/**
 * Looks for a new version each time the app comes back to the screen (an installed app can stay open for days).
 * @param {ServiceWorkerRegistration} reg - the registration of the service worker
 */
function recheckOnReturn(reg) {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    try { Promise.resolve(reg.update()).catch(() => { }); } catch (err) { /* ignore */ }
  });
}
//#END
