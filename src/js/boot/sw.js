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
      navigator.serviceWorker.register('sw.js').then(recheckOnReturn).catch(() => { });
    }
  } catch (e) { /* ignore */ }
  //#END
}
