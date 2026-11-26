/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Registers the service worker (offline use) in the web and installed builds.
 */

/** Registers the service worker (offline use) in the web and installed builds. */
function registerSW() {
  //#STANDALONE
  try {
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      listenForUpdate();
      navigator.serviceWorker.register('sw.js').then(reg => { recheckOnReturn(reg); keepEnglish(); }).catch(() => { });
    }
  } catch (e) { /* ignore */ }
  //#END
}

/**
 * Asks the service worker to keep the English translations for offline use, on a device that reads the app in
 * English (the public site serves them as a file, en.js, that French readers never download).
 */
function keepEnglish() {
  try {
    if (!EN_URL || LANG !== 'en' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then(reg => { if (reg.active) reg.active.postMessage({ keep: EN_URL }); }).catch(() => { });
  } catch (e) { /* ignore */ }
}
