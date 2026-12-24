/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Chooses the guide text for the current language. The public site holds neither guide in its page: the
 * English one comes with en.js, the French one with guide-fr.js, loaded the first time the guide opens (and kept
 * by the service worker for offline use).
 */

/** Address of the file of the French guide on the public site; "" when the guide is inside the page. */
const HELP_FR_URL = /*FRURL*/''/*END*/;

/**
 * The sections of the guide in the current language, or null while the French guide is not there yet.
 * @returns {?Array<Array>} [icon, title, html, open?]
 */
function helpSections() {
  /* the « true » arguments: a page and a guide file of two different versions may meet in the offline cache */
  const en = typeof helpSectionsEN === 'function' ? helpSectionsEN : window.__HELP_EN && window.__HELP_EN(true, legendHTML);
  const fr = typeof helpSectionsFR === 'function' ? helpSectionsFR : window.__HELP_FR && window.__HELP_FR(true, legendHTML);
  if (LANG === 'en' && en) return en(true);
  return fr ? fr(true) : null;                                         /* French when an older en.js is all there is */
}

/** The files of the public site being loaded or loaded (promises), so that each is asked for once. */
const LOADS = {};

/**
 * Loads a script of the public site.
 * @param {string} url - its address
 * @returns {Promise<boolean>} true once it has run, false when it cannot be fetched (it can then be asked for again)
 */
const loadOnce = url => LOADS[url] = LOADS[url] || new Promise(done => {
  const s = document.createElement('script');
  s.src = url; s.onload = () => done(true);
  s.onerror = () => { delete LOADS[url]; s.remove(); done(false); };
  document.head.appendChild(s);
});

/**
 * Loads the French guide on the public site.
 * @returns {Promise<boolean>} true once it is there
 */
const helpLoadFR = () => window.__HELP_FR || !HELP_FR_URL ? Promise.resolve(!!window.__HELP_FR) : loadOnce(HELP_FR_URL).then(() => !!window.__HELP_FR);
