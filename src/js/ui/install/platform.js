/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Installing on a phone: which device and browser this is, and whether the app already runs from its icon.
 */

/** localStorage key set once the invitation to install was refused, or the app installed (a setting of this device). */
const INST_KEY = 'feutres-install';

/**
 * The kind of device and browser: "ios" (Safari), "iosother", "android" (Chrome and alike), "samsung",
 * "firefox", "inapp" (a browser built into another app, which cannot install) or "desktop".
 * @param {{userAgent?: string, maxTouchPoints?: number}} nav - navigator
 * @returns {string}
 */
function instPlatform(nav) {
  const ua = String((nav && nav.userAgent) || '');
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && (nav.maxTouchPoints | 0) > 1);
  if (!ios && !/Android/.test(ua)) return 'desktop';
  if (/FBAN|FBAV|FB_IAB|Instagram|Snapchat|musical_ly|Line\/|; wv\)/.test(ua)) return 'inapp';
  if (ios) return /CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua) ? 'iosother' : 'ios';
  return /SamsungBrowser/.test(ua) ? 'samsung' : /Firefox/.test(ua) ? 'firefox' : 'android';
}

/**
 * True when the app runs from its icon on the home screen.
 * @returns {boolean}
 */
function instRunning() {
  try { return navigator.standalone === true || !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches); } catch (e) { return false; }
}

/**
 * True when installing makes sense here: a page served by a web site, not opened from its icon.
 * @returns {boolean}
 */
const instPossible = () => STANDALONE && /^https?:$/.test(location.protocol || '') && !instRunning();
